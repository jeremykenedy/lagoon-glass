package com.jeremykenedy.lagoonglass;

import java.util.Arrays;
import java.util.Random;

public final class LagoonTest {
  private static void check(boolean condition) {
    if (!condition) throw new AssertionError();
  }

  public static void main(String[] args) {
    String[] values = new String[LagoonOptions.SCHEMA.length];
    for (int row = 0; row < values.length; row++) values[row] = LagoonOptions.SCHEMA[row][2];
    LagoonOptions defaults = new LagoonOptions(values, new Random(1), false);
    check(
        defaults.palette == 0
            && defaults.density == 1
            && defaults.speed == 1
            && defaults.brightness == 1);
    check(!LagoonOptions.supported(null, "random"));
    check(!LagoonOptions.supported("palette", null));
    check(!LagoonOptions.supported("palette", "invalid"));
    check(!LagoonOptions.supported("randomize_all", "random"));
    check(LagoonOptions.supported("randomize_all", "true"));
    check(LagoonOptions.supported("randomize_all", "false"));
    for (int row = 0; row < values.length; row++) {
      String[] spec = LagoonOptions.SCHEMA[row];
      check(LagoonOptions.row(spec[0]) == row);
      for (int option = 3; option < spec.length; option++) {
        values[row] = spec[option];
        check(LagoonOptions.supported(spec[0], values[row]));
        LagoonOptions resolved = new LagoonOptions(values, new Random(1), false);
        check(resolved.speed > 0 && resolved.brightness > 0);
      }
      values[row] = null;
      LagoonOptions fallback = new LagoonOptions(values, new Random(1), false);
      check(fallback.speed > 0);
      values[row] = spec[2];
      check(LagoonOptions.supported(spec[0], "random"));
    }
    Arrays.fill(values, "random");

    boolean slow = false, fast = false;
    for (int seed = 0; seed < 100; seed++) {
      LagoonOptions opts = new LagoonOptions(values, new Random(seed * 73), seed % 2 == 0);
      check(opts.palette >= 0 && opts.palette <= 2 && opts.density >= 0 && opts.density <= 2);
      slow |= opts.speed < 1;
      fast |= opts.speed > 1;
    }
    check(slow && fast);
    values[0] = "invalid";
    check(new LagoonOptions(values, new Random(5), false).palette == 0);
  }
}
