const numbers = [1, 2, 3];

async function double(num) {
    return num * 2;
}

async function main() {
    const result = [];
    for (const n of numbers) {
        const doubled = await double(n);
        result.push(doubled);
    }
    console.log(result); // [2, 4, 6]
}

main();
