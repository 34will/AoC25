import { readFileSync } from "node:fs";

const inputFile: string = readFileSync(`${__dirname}/input.txt`, { encoding: 'utf-8' });
const MAX: number = 100;
const START: number = 50;
let password = 0;
const result = inputFile
    .split('\n')
    .filter(x => !!x)
    .map(x => (x[0] === 'L' ? -1 : 1) * (parseInt(x.substring(1), 10)))
    .reduce((previous, current) => {
        const inputResult = (MAX + (previous + current)) % MAX;
        password += (inputResult === 0 ? 1 : 0);
        return inputResult;
    }, START);
console.log(result, password);