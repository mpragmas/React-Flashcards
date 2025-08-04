import { useEffect, useState } from "react";

const CurrencyUseffect = () => {
  const [fromCur, setFromCur] = useState("USD");
  const [toCur, setToCur] = useState("USD");
  const [amount, setAmount] = useState(0);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [allCurrency, setAllCurrency] = useState({});

  async function getAllCurrency() {
    const res = await fetch(`https://api.frankfurter.dev/v1/currencies`);

    const data = await res.json();

    setAllCurrency(data);
  }

  useEffect(() => {
    getAllCurrency();
  }, []);

  console.log(allCurrency);

  async function convert() {
    try {
      setIsLoading(true);
      const res = await fetch(
        `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCur}&to=${toCur}`
      );

      const data = await res.json();

      console.log(data);

      setTotal(data.rates[toCur]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (fromCur != toCur && amount) convert();
  }, [toCur, fromCur, amount]);

  return (
    <div className="mt-[30%] py-20">
      <h1 className="text-3xl font-bold mb-11">Converter</h1>
      <div className=" space-x-3">
        <input
          value={amount}
          onChange={(e) => setAmount(+e.target.value)}
          className="border px-1 rounded-md border-gray-900"
        />

        <select
          value={fromCur}
          onChange={(e) => setFromCur(e.target.value)}
          className="border border-gray-900"
        >
          {Object.entries(allCurrency).map(([k, v]) => {
            return (
              <option key={k} value={k}>
                {v}
              </option>
            );
          })}

          {/* <option value="CAD">Canadian Dollars</option>
          <option value="EUR">EUR</option> */}
        </select>

        <select
          value={toCur}
          onChange={(e) => setToCur(e.target.value)}
          className="border border-gray-900"
        >
          {Object.entries(allCurrency).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}

          {/* <option value="USD">US Dollars</option>
          <option value="CAD">Canadian Dollars</option>
          <option value="EUR">EUR</option> */}
        </select>

        <div className="mt-11 font-bold">
          {isLoading ? <p>converting...</p> : <p>converted: {total}</p>}
        </div>
      </div>
    </div>
  );
};

export default CurrencyUseffect;
