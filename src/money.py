"""Python tools and simulation for the Trillionaire game."""
GOAL = 1_000_000_000_000


def collect(balance: int, amount: int) -> int:
    """Safely collect money without exceeding the trillion-pound goal."""
    if balance < 0:
        balance = 0
    if amount < 0:
        amount = 0
    return min(GOAL, balance + amount)


def format_pounds(amount: int) -> str:
    if amount >= 1_000_000_000_000:
        return f"£{amount / 1_000_000_000_000:g} trillion"
    if amount >= 1_000_000_000:
        return f"£{amount / 1_000_000_000:.2f} billion"
    if amount >= 1_000_000:
        return f"£{amount / 1_000_000:.2f} million"
    return f"£{amount:,}"
