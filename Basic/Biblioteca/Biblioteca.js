function compararCadenas(a, b) {

    const m = a.length;
    const n = b.length;

    // matriz LCS
    const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));

    // llenar matriz
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {

            if (a[i-1] === b[j-1]) {
                dp[i][j] = dp[i-1][j-1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
            }
        }
    }

    // reconstruir coincidencias
    let i = m;
    let j = n;
    let coincidencias = "";

    while (i > 0 && j > 0) {

        if (a[i-1] === b[j-1]) {
            coincidencias = a[i-1] + coincidencias;
            i--;
            j--;
        } else if (dp[i-1][j] > dp[i][j-1]) {
            i--;
        } else {
            j--;
        }
    }

    console.log("Coincidencias:");
    console.log(coincidencias);

    console.log("\nDiferencias aproximadas:");
    console.log("Texto 1:", a);
    console.log("Texto 2:", b);
}

// ejemplo
const texto1 = "biblioteca del congreso de colombia";
const texto2 = "library of congress of united states";

compararCadenas(texto1, texto2);