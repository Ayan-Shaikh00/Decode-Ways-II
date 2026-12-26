
function numDecodings(s: string): number {
    const MOD = 1_000_000_007;

    function singleWays(ch: string): number {
        if (ch === '*') return 9;
        if (ch === '0') return 0;
        return 1;
    }

    function doubleWays(a: string, b: string): number {
        if (a === '*' && b === '*') return 15;

        if (a === '*') {
            return Number(b) <= 6 ? 2 : 1;
        }

        if (b === '*') {
            if (a === '1') return 9;
            if (a === '2') return 6;
            return 0;
        }

        const num = Number(a + b);
        return num >= 10 && num <= 26 ? 1 : 0;
    }

    let prev2 = 1;
    let prev1 = singleWays(s[0]);

    for (let i = 1; i < s.length; i++) {
        const one = singleWays(s[i]);
        const two = doubleWays(s[i - 1], s[i]);

        const current =
            (one * prev1 + two * prev2) % MOD;

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}
