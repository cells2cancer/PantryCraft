package app.pantrycraft.kitchen;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.os.Parcelable;
import android.provider.MediaStore;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/** One window that shows the same screens as the PC app. Everything they need from the phone goes through Bridge. */
public class Main extends Activity {
  static final String HOME = "https://kitchen.pantrycraft.invalid/";
  private static final int PICK = 7, SCAN = 8, SNAP = 9;
  WebView web;
  Bridge bridge;
  private ValueCallback<Uri[]> waiting;
  private PermissionRequest scan;
  private boolean justPick;
  private boolean asked;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.setLayoutParams(new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    web.setBackgroundColor(getResources().getColor(R.color.paper));
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    setContentView(web);
    if (Bridge.VERSION == null) Bridge.VERSION = version();
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setAllowFileAccess(false); s.setAllowContentAccess(true); s.setTextZoom(Math.min(130, Math.max(85, Math.round(100 * getResources().getConfiguration().fontScale)))); s.setSupportZoom(false); s.setMediaPlaybackRequiresUserGesture(false); s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    bridge = new Bridge(this);
    web.addJavascriptInterface(bridge, "Native");
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return serve(r.getUrl()); }
      public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { String u = r.getUrl().toString(); if (u.startsWith(HOME)) return false; bridge.open(u); return true; }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> done, FileChooserParams p) { choose(done, p); return true; }
      // The barcode scanner on our own screens may use the camera, once the phone's owner says so. Nothing else may, and never the microphone.
      @Override public void onPermissionRequest(PermissionRequest r) {
        boolean video = false; for (String x : r.getResources()) if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(x)) video = true;
        if (!video || !HOME.startsWith(r.getOrigin().toString())) { r.deny(); return; }
        if (camera()) { r.grant(new String[] { PermissionRequest.RESOURCE_VIDEO_CAPTURE }); return; }
        if (scan != null) scan.deny(); scan = r; requestPermissions(new String[] { Manifest.permission.CAMERA }, SCAN);
      }
      @Override public void onPermissionRequestCanceled(PermissionRequest r) { if (scan == r) scan = null; }
    });
    web.loadUrl(HOME + "index.html");
  }
  private String version() { try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return "1.0.0"; } }

  // ---- the screens, the photos and the saved kitchen, all from this phone ----
  private static String type(String p) {
    if (p.endsWith(".html")) return "text/html"; if (p.endsWith(".js")) return "text/javascript"; if (p.endsWith(".css")) return "text/css"; if (p.endsWith(".svg")) return "image/svg+xml";
    if (p.endsWith(".png")) return "image/png"; if (p.endsWith(".woff2")) return "font/woff2"; if (p.endsWith(".json")) return "application/json"; return "application/octet-stream";
  }
  private static WebResourceResponse answer(int code, String type, InputStream in, boolean keep) {
    Map<String, String> h = new HashMap<String, String>();
    h.put("Cache-Control", keep ? "max-age=31536000, immutable" : "no-store"); h.put("X-Content-Type-Options", "nosniff");
    boolean text = type.startsWith("text/") || type.endsWith("json") || type.endsWith("xml");
    return new WebResourceResponse(type, text ? "utf-8" : null, code, code == 200 ? "OK" : "Not Found", h, in);
  }
  private WebResourceResponse serve(Uri u) {
    if (!u.toString().startsWith(HOME)) return answer(404, "text/plain", new ByteArrayInputStream(new byte[0]), false);
    String p = u.getPath();
    try {
      if (p.startsWith("/photo/")) { byte[] b = bridge.look(p.substring(7), u.getQuery() != null); if (b != null) return answer(200, Bridge.kind(b), new ByteArrayInputStream(b), u.getQuery() != null); }
      else if (p.equals("/native/all")) return answer(200, "application/json", new ByteArrayInputStream(bridge.all()), false);
      else if (p.startsWith("/native/r/")) { byte[] b = bridge.took(Integer.parseInt(p.substring(10))); if (b != null) return answer(200, "application/octet-stream", new ByteArrayInputStream(b), false); }
      else if (p.matches("/[\\w-]+(/[\\w-]+)*\\.(html|js|css|svg|png|woff2|json)")) return answer(200, type(p), getAssets().open("ui" + p), false);
    } catch (Exception e) { }
    return answer(404, "text/plain", new ByteArrayInputStream(new byte[0]), false);
  }

  // ---- choosing or taking a photo ----
  private boolean camera() { return checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED; }
  @Override public void onRequestPermissionsResult(int code, String[] what, int[] how) {
    super.onRequestPermissionsResult(code, what, how);
    if (code == SCAN && scan != null) { PermissionRequest r = scan; scan = null; if (camera()) r.grant(new String[] { PermissionRequest.RESOURCE_VIDEO_CAPTURE }); else r.deny(); }
    if (code == SNAP && waiting != null) launch(justPick);
  }
  private void choose(ValueCallback<Uri[]> done, WebChromeClient.FileChooserParams p) {
    if (waiting != null) waiting.onReceiveValue(null); waiting = done; justPick = !p.isCaptureEnabled();
    if (camera()) launch(justPick); else requestPermissions(new String[] { Manifest.permission.CAMERA }, SNAP);   // an app that asks for the camera at all has to have it before it may open the camera app
  }
  private void launch(boolean pickToo) {
    File f = Files.of(getCacheDir(), "camera.jpg"); f.delete();
    Uri at = Uri.parse(Files.AT + "camera.jpg");
    Intent cam = new Intent(MediaStore.ACTION_IMAGE_CAPTURE); cam.putExtra(MediaStore.EXTRA_OUTPUT, at); cam.setClipData(ClipData.newRawUri("", at)); cam.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
    Intent pick = new Intent(Intent.ACTION_GET_CONTENT); pick.addCategory(Intent.CATEGORY_OPENABLE); pick.setType("image/*");
    Intent go = camera() ? cam : pick;
    if (pickToo && camera()) { go = Intent.createChooser(pick, "Add a photo"); go.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Parcelable[] { cam }); }
    try { startActivityForResult(go, PICK); }
    catch (ActivityNotFoundException e) { try { startActivityForResult(pick, PICK); } catch (ActivityNotFoundException x) { waiting.onReceiveValue(null); waiting = null; } }
  }
  @Override protected void onActivityResult(int code, int result, Intent d) {
    super.onActivityResult(code, result, d);
    if (code != PICK || waiting == null) return;
    Uri[] out = null; File f = Files.of(getCacheDir(), "camera.jpg");
    if (result == RESULT_OK) { if (d != null && d.getData() != null && !"camera.jpg".equals(d.getData().getLastPathSegment())) out = new Uri[] { d.getData() }; else if (f.length() > 0) out = new Uri[] { Uri.parse(Files.AT + "camera.jpg") }; }
    waiting.onReceiveValue(out); waiting = null;
  }

  // ---- coming and going ----
  void run(final String js) { runOnUiThread(new Runnable() { public void run() { if (web != null) web.evaluateJavascript(js, null); } }); }
  @Override public void onBackPressed() {
    web.evaluateJavascript("window.__back ? window.__back() : false", new ValueCallback<String>() { public void onReceiveValue(String v) { if (!"true".equals(v)) moveTaskToBack(true); } });
  }
  @Override protected void onResume() { super.onResume(); web.onResume(); if (asked) run("window.__woke && window.__woke()"); asked = true; }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onDestroy() { bridge.close(); WebView w = web; web = null; if (w != null) { ((ViewGroup) w.getParent()).removeView(w); w.destroy(); } super.onDestroy(); }
}
