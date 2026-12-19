package app.pantrycraft.kitchen;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Lends exactly two files to other apps: an empty one for the camera to write to, and a downloaded update for the installer to read. */
public class Files extends ContentProvider {
  static final String AT = "content://app.pantrycraft.kitchen.files/";
  static File of(File cache, String name) { return new File(cache, name); }
  private File find(Uri u) throws FileNotFoundException {
    String n = u.getLastPathSegment();
    if (!"camera.jpg".equals(n) && !"update.apk".equals(n)) throw new FileNotFoundException();
    return of(getContext().getCacheDir(), n);
  }
  @Override public boolean onCreate() { return true; }
  @Override public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException {
    boolean camera = "camera.jpg".equals(u.getLastPathSegment());
    return ParcelFileDescriptor.open(find(u), camera ? ParcelFileDescriptor.MODE_READ_WRITE | ParcelFileDescriptor.MODE_CREATE | (mode.indexOf('w') >= 0 ? ParcelFileDescriptor.MODE_TRUNCATE : 0) : ParcelFileDescriptor.MODE_READ_ONLY);
  }
  @Override public String getType(Uri u) { return "update.apk".equals(u.getLastPathSegment()) ? "application/vnd.android.package-archive" : "image/jpeg"; }
  @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
    MatrixCursor c = new MatrixCursor(new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE });
    try { File f = find(u); c.addRow(new Object[] { f.getName(), f.length() }); } catch (FileNotFoundException e) { }
    return c;
  }
  @Override public Uri insert(Uri u, ContentValues v) { return null; }
  @Override public int delete(Uri u, String s, String[] a) { return 0; }
  @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
