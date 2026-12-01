# API Budget Guard

Process a JSON timing report and compare each sample with a declared performance budget. Useful in local benchmarks and release checks.

## Usage

```sh
node index.js timings.json
```

Example input:

```json
{"budgetMs":200,"samples":[{"name":"health","durationMs":42}]}
```

The process exits nonzero when one or more samples exceed the budget.

## Test

```sh
npm test
```

## License

MIT
