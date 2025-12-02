import { readFileSync } from "node:fs";

const inputFile: string = readFileSync(`${__dirname}/input.txt`, { encoding: 'utf-8' });
const MAX: number = 100;
const START: number = 50;
let password = 0;
const finalDial = inputFile
    .split('\n')
    .filter(x => !!x)
    .map(x => (x[0] === 'L' ? -1 : 1) * (parseInt(x.substring(1), 10)))
    .reduce((previous, current) => {
        password += Math.abs(Math.trunc(current / MAX));
        let result = previous + (current % MAX);
        if (result === 0)
            password++;
        else if (result >= MAX) {
            result %= MAX;
            if (previous !== 0 || result === 0)
                password++;
        } else if (result < 0) {
            if (previous !== 0)
                password++;
            result += MAX;
        }
        return result;
    }, START);
console.log(`Dial Final: ${finalDial}, 0x434C49434B Password: ${password}`);