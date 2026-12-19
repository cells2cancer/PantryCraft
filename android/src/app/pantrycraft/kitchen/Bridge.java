package app.pantrycraft.kitchen;

import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.print.PrintManager;
import android.util.Base64;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.Inet6Address;
import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.SocketTimeoutException;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONArray;
import org.json.JSONObject;

/** What the screens may ask of the phone: keep records and photos, talk to the server at home, look something up on the web. */
public class Bridge {
  static String VERSION;
  private final Main me;
  private final SQLiteDatabase db;
  private final File photos, small;
  private final ExecutorService work = Executors.newCachedThreadPool();
  private final ConcurrentHashMap<Integer, byte[]> got = new ConcurrentHashMap<Integer, byte[]>();
  private final ConcurrentHashMap<Integer, HttpURLConnection> open = new ConcurrentHashMap<Integer, HttpURLConnection>();
  private volatile String server = "", token = "";
  private volatile long quiet = 0;

  Bridge(Main m) {
    me = m;
    db = new SQLiteOpenHelper(m, "kitchen.db", null, 1) {
      @Override public void onCreate(SQLiteDatabase d) { d.execSQL("CREATE TABLE rec(id TEXT PRIMARY KEY, v TEXT NOT NULL)"); d.execSQL("CREATE TABLE meta(k TEXT PRIMARY KEY, v TEXT)"); }
      @Override public void onUpgrade(SQLiteDatabase d, int a, int b) { }
    }.getWritableDatabase();
    photos = new File(m.getFilesDir(), "photos"); small = new File(m.getFilesDir(), "small"); photos.mkdirs(); small.mkdirs();
  }
  void close() { work.shutdownNow(); for (HttpURLConnection c : open.values()) drop(c); db.close(); }
  private void tell(int id, int status, String text) { me.run("window.__native(" + id + "," + status + "," + JSONObject.quote(text == null ? "" : text) + ")"); }

  // ---- records ----
  byte[] all() throws Exception {
    ByteArrayOutputStream o = new ByteArrayOutputStream(1 << 20); o.write('[');
    Cursor c = db.rawQuery("SELECT v FROM rec", null);
    try { boolean first = true; while (c.moveToNext()) { if (!first) o.write(','); first = false; o.write(c.getString(0).getBytes("UTF-8")); } } finally { c.close(); }
    o.write(']'); return o.toByteArray();
  }
  @JavascriptInterface public String put(String json) {
    db.beginTransaction();
    try {
      JSONArray l = new JSONArray(json);
      for (int i = 0; i < l.length(); i++) {
        JSONArray r = l.getJSONArray(i);
        if (r.isNull(1)) db.delete("rec", "id=?", new String[] { r.getString(0) });
        else { ContentValues v = new ContentValues(); v.put("id", r.getString(0)); v.put("v", r.getString(1)); db.insertWithOnConflict("rec", null, v, SQLiteDatabase.CONFLICT_REPLACE); }
      }
      db.setTransactionSuccessful(); return "";
    } catch (Exception e) { return "That could not be saved on this phone."; } finally { db.endTransaction(); }
  }
  @JavascriptInterface public void wipe() { db.delete("rec", null, null); }
  @JavascriptInterface public String meta(String k) { Cursor c = db.rawQuery("SELECT v FROM meta WHERE k=?", new String[] { k }); try { return c.moveToNext() ? c.getString(0) : ""; } finally { c.close(); } }
  @JavascriptInterface public void setMeta(String k, String x) { ContentValues v = new ContentValues(); v.put("k", k); v.put("v", x); db.insertWithOnConflict("meta", null, v, SQLiteDatabase.CONFLICT_REPLACE); }
  @JavascriptInterface public String info() { try { return new JSONObject().put("version", VERSION).put("model", Build.MODEL).put("android", Build.VERSION.SDK_INT).toString(); } catch (Exception e) { return "{}"; } }

  // ---- the network: home addresses only for the server, never home addresses for the web ----
  private static boolean atHome(InetAddress a) { if (a instanceof Inet6Address && (a.getAddress()[0] & 0xfe) == 0xfc) return true; return a.isSiteLocalAddress() || a.isLoopbackAddress() || a.isLinkLocalAddress(); }
  private HttpURLConnection connect(String at, boolean home, int timeout) throws IOException {
    URL u = new URL(at); if (!u.getProtocol().equals("https") && !u.getProtocol().equals("http")) throw new IOException("no");
    for (InetAddress a : InetAddress.getAllByName(u.getHost())) if (atHome(a) != home || a.isAnyLocalAddress()) throw new IOException(home ? "That isn’t an address on your home network." : "That address can’t be opened.");
    HttpURLConnection c = (HttpURLConnection) (home ? u.openConnection(java.net.Proxy.NO_PROXY) : u.openConnection());
    c.setInstanceFollowRedirects(false); c.setConnectTimeout(Math.min(timeout, home ? 5000 : 15000)); c.setReadTimeout(timeout); c.setUseCaches(false); return c;
  }
  private static void drop(HttpURLConnection c) { try { c.disconnect(); } catch (Exception e) { } }
  private static byte[] read(InputStream in, int max) throws IOException {
    if (in == null) return new byte[0]; ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n;
    try { while ((n = in.read(b)) > 0) { o.write(b, 0, n); if (o.size() > max) throw new IOException("That’s too big."); } } finally { in.close(); } return o.toByteArray();
  }
  private static InputStream body(HttpURLConnection c) throws IOException { return c.getResponseCode() >= 400 ? c.getErrorStream() : c.getInputStream(); }
  private static void heads(HttpURLConnection c, String headers) throws Exception { JSONObject h = new JSONObject(headers); for (Iterator<String> k = h.keys(); k.hasNext();) { String n = k.next(); c.setRequestProperty(n, h.getString(n)); } }

  @JavascriptInterface public void http(final int id, final String method, final String at, final String headers, final String send, final int timeout, final boolean home) {
    work.execute(new Runnable() { public void run() {
      HttpURLConnection c = null;
      try {
        c = connect(at, home, timeout); open.put(id, c); c.setRequestMethod(method); heads(c, headers);
        if (send != null && method.equals("POST")) { byte[] b = send.getBytes("UTF-8"); c.setDoOutput(true); c.setRequestProperty("Content-Type", "application/json"); c.setFixedLengthStreamingMode(b.length); OutputStream o = c.getOutputStream(); o.write(b); o.close(); }
        int status = c.getResponseCode(); byte[] b = read(body(c), 60000000); got.put(id, b);
        tell(id, status, new JSONObject().put("location", c.getHeaderField("Location")).put("content-type", c.getHeaderField("Content-Type")).toString());
      } catch (Exception e) { tell(id, 0, e instanceof SocketTimeoutException ? "timeout" : String.valueOf(e.getMessage())); }
      finally { open.remove(id); if (c != null) drop(c); }
    } });
  }
  @JavascriptInterface public void cancel(int id) { final HttpURLConnection c = open.remove(id); if (c != null) work.execute(new Runnable() { public void run() { drop(c); } }); }
  byte[] took(int id) { return got.remove(id); }

  @JavascriptInterface public void find(final int id) {
    work.execute(new Runnable() { public void run() {
      JSONArray out = new JSONArray(); DatagramSocket s = null;
      try {
        s = new DatagramSocket(); s.setBroadcast(true); s.setSoTimeout(300); List<InetAddress> to = new ArrayList<InetAddress>(); to.add(InetAddress.getByName("255.255.255.255"));
        for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) if (n.isUp() && !n.isLoopback()) for (InterfaceAddress a : n.getInterfaceAddresses()) if (a.getBroadcast() != null) to.add(a.getBroadcast());
        byte[] ask = "PANTRYCRAFT?1".getBytes("US-ASCII"); long end = System.currentTimeMillis() + 2200, again = 0; Set<String> seen = new HashSet<String>();
        while (System.currentTimeMillis() < end) {
          if (System.currentTimeMillis() >= again) { for (InetAddress a : to) try { s.send(new DatagramPacket(ask, ask.length, a, 8481)); } catch (IOException e) { } again = System.currentTimeMillis() + 600; }
          try { DatagramPacket p = new DatagramPacket(new byte[4096], 4096); s.receive(p); JSONObject j = new JSONObject(new String(p.getData(), 0, p.getLength(), "UTF-8")); if ("PantryCraft".equals(j.optString("app")) && atHome(p.getAddress()) && seen.add(j.optString("id"))) out.put(new JSONObject().put("id", j.optString("id")).put("name", j.optString("name", "Server")).put("recipes", j.optInt("recipes")).put("food", j.optInt("food")).put("url", "http://" + p.getAddress().getHostAddress() + ":" + j.optInt("port", 8480))); } catch (SocketTimeoutException e) { } catch (org.json.JSONException e) { }
        }
      } catch (Exception e) { } finally { if (s != null) s.close(); }
      tell(id, 200, out.toString());
    } });
  }

  // ---- photos: named after what is in them ----
  @JavascriptInterface public void server(String url, String tok) { server = url; token = tok; quiet = 0; }
  private static boolean ok(String h) { return h.matches("[0-9a-f]{20}"); }
  private static File at(File dir, String h) { return new File(new File(dir, h.substring(0, 2)), h + ".jpg"); }
  static String kind(byte[] b) { int x = b.length > 0 ? b[0] & 255 : 0; return x == 0x89 ? "image/png" : x == 0x47 ? "image/gif" : x == 0x52 ? "image/webp" : "image/jpeg"; }
  private static String hex(byte[] b, int n) throws Exception { StringBuilder s = new StringBuilder(); for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x & 255)); return s.substring(0, n); }
  private static void write(File f, byte[] b) throws IOException { f.getParentFile().mkdirs(); File t = File.createTempFile("photo", null, f.getParentFile()); FileOutputStream o = new FileOutputStream(t); try { o.write(b); } finally { o.close(); } if (!t.renameTo(f)) t.delete(); }
  private static byte[] file(File f) throws IOException { return read(new FileInputStream(f), 40000000); }
  private byte[] ask(String h, boolean little, int timeout) throws Exception {
    if (server.isEmpty()) return null; HttpURLConnection c = connect(server + "/pc/photo/" + h + (little ? "?s" : ""), true, timeout); c.setRequestProperty("Authorization", "Bearer " + token);
    try { return c.getResponseCode() == 200 ? read(c.getInputStream(), 30000000) : null; } finally { drop(c); }
  }
  // A photo for the screen: from this phone if it's here, otherwise from the server, otherwise whatever size there is.
  byte[] look(String h, boolean little) throws Exception {
    if (!ok(h)) return null; File big = at(photos, h), tiny = at(small, h);
    if (little) { if (tiny.exists()) return file(tiny); if (big.exists()) { byte[] b = shrink(file(big)); write(tiny, b); return b; } } else if (big.exists()) return file(big);
    if (System.currentTimeMillis() > quiet) try { byte[] b = ask(h, little, 8000); if (b != null) { if (little) write(tiny, b); else if (hex(b, 20).equals(h)) write(big, b); return b; } } catch (IOException e) { quiet = System.currentTimeMillis() + 15000; }   // no point in asking again for every picture on the page
    return tiny.exists() ? file(tiny) : null;
  }
  private static byte[] shrink(byte[] b) {
    BitmapFactory.Options o = new BitmapFactory.Options(); o.inJustDecodeBounds = true; BitmapFactory.decodeByteArray(b, 0, b.length, o); if (o.outWidth <= 520) return b;
    o.inJustDecodeBounds = false; o.inSampleSize = Math.max(1, Integer.highestOneBit(o.outWidth / 520)); Bitmap m = BitmapFactory.decodeByteArray(b, 0, b.length, o); if (m == null) return b;
    Bitmap s = Bitmap.createScaledBitmap(m, 520, Math.max(1, Math.round(520f * m.getHeight() / m.getWidth())), true); ByteArrayOutputStream out = new ByteArrayOutputStream(); s.compress(Bitmap.CompressFormat.JPEG, 80, out); return out.toByteArray();
  }
  @JavascriptInterface public String savePhoto(String b64) { try { byte[] b = Base64.decode(b64, Base64.DEFAULT); String h = hex(b, 20); File f = at(photos, h); if (!f.exists()) write(f, b); return h; } catch (Exception e) { return ""; } }
  private static JSONArray names(File d) { JSONArray l = new JSONArray(); File[] a = d.listFiles(); if (a != null) for (File x : a) { String[] n = x.list(); if (n != null) for (String s : n) if (s.matches("[0-9a-f]{20}\\.jpg")) l.put(s.substring(0, 20)); } return l; }
  @JavascriptInterface public String photos() { try { return new JSONObject().put("full", names(photos)).put("small", names(small)).toString(); } catch (Exception e) { return "{\"full\":[],\"small\":[]}"; } }
  @JavascriptInterface public void getPhoto(final int id, final String h) { work.execute(new Runnable() { public void run() { try { if (!ok(h)) { tell(id, 400, ""); return; } byte[] b = ask(h, true, 30000); if (b != null) write(at(small, h), b); tell(id, b == null ? 404 : 200, ""); } catch (Exception e) { tell(id, 0, String.valueOf(e.getMessage())); } } }); }
  @JavascriptInterface public void sendPhoto(final int id, final String h) {
    work.execute(new Runnable() { public void run() {
      HttpURLConnection c = null; try { File f = at(photos, h); if (!ok(h) || !f.exists()) { tell(id, 404, ""); return; } byte[] b = file(f); c = connect(server + "/pc/photo/" + h, true, 120000); c.setRequestMethod("POST"); c.setDoOutput(true); c.setRequestProperty("Authorization", "Bearer " + token); c.setRequestProperty("Content-Type", "application/octet-stream"); c.setFixedLengthStreamingMode(b.length); OutputStream o = c.getOutputStream(); o.write(b); o.close(); tell(id, c.getResponseCode(), ""); } catch (Exception e) { tell(id, 0, String.valueOf(e.getMessage())); } finally { if (c != null) drop(c); }
    } });
  }

  // ---- small favors ----
  @JavascriptInterface public void open(String u) { if (u == null || !u.matches("(?i)https?://.*")) return; try { me.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u)).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (Exception e) { } }
  @JavascriptInterface public void awake(final boolean on) { me.runOnUiThread(new Runnable() { public void run() { if (on) me.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else me.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); } }); }
  @JavascriptInterface public void print() { me.runOnUiThread(new Runnable() { public void run() { ((PrintManager) me.getSystemService(Context.PRINT_SERVICE)).print("Pantry Craft", me.web.createPrintDocumentAdapter("Pantry Craft"), null); } }); }
  @JavascriptInterface public void bars(final boolean dark) {
    me.runOnUiThread(new Runnable() { public void run() {
      me.getWindow().setStatusBarColor(Color.parseColor(dark ? "#201b18" : "#fbfaf8")); me.getWindow().setNavigationBarColor(Color.parseColor(dark ? "#1a1614" : "#f3f0ec"));
      me.getWindow().getDecorView().setSystemUiVisibility(dark ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | 0x10);   // 0x10: dark buttons on a light bar at the bottom
      if (me.web != null) me.web.setBackgroundColor(Color.parseColor(dark ? "#201b18" : "#fbfaf8"));
    } });
  }
  // A new version of this app: fetched, checked, then handed to Android, which asks before installing it.
  @JavascriptInterface public void update(final int id, final String at, final String sha, final int size) {
    work.execute(new Runnable() { public void run() {
      HttpURLConnection c = null;
      try {
        String u = at; for (int i = 0; ; i++) { c = connect(u, false, 60000); int s = c.getResponseCode(); if (s >= 300 && s < 400 && i < 5) { u = new URL(new URL(u), c.getHeaderField("Location")).toString(); drop(c); continue; } if (s != 200) throw new IOException("The update couldn’t be downloaded."); break; }
        File f = Files.of(me.getCacheDir(), "update.apk"); MessageDigest d = MessageDigest.getInstance("SHA-256"); InputStream in = c.getInputStream(); FileOutputStream o = new FileOutputStream(f); byte[] b = new byte[32768]; int n, t = 0, told = 0;
        try { while ((n = in.read(b)) > 0) { o.write(b, 0, n); d.update(b, 0, n); t += n; if (t > 100000000) throw new IOException("The update is too big."); if (t - told > size / 25) { told = t; tell(id, 100, String.valueOf(size > 0 ? Math.min(1.0, (double) t / size) : 0)); } } } finally { in.close(); o.close(); }
        StringBuilder x = new StringBuilder(); for (byte y : d.digest()) x.append(String.format("%02x", y & 255)); if (!x.toString().equals(sha)) { f.delete(); throw new IOException("The update didn’t arrive in one piece. Try again."); } tell(id, 200, "");
      } catch (Exception e) { tell(id, 0, String.valueOf(e.getMessage())); } finally { if (c != null) drop(c); }
    } });
  }
  @JavascriptInterface public void install() { try { me.startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(Uri.parse(Files.AT + "update.apk"), "application/vnd.android.package-archive").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)); } catch (Exception e) { } }
}
