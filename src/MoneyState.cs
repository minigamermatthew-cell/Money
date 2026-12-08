// C# WebAssembly-compatible money state model.
public sealed class TrillionaireState {
  public const long Goal = 1_000_000_000_000L;
  public long Balance { get; private set; }

  public long Collect(long amount) {
    if (amount < 0) amount = 0;
    Balance = amount > Goal - Balance ? Goal : Balance + amount;
    return Balance;
  }
}
