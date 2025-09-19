import axios from "axios";
import { useEffect, useState } from "react";
import { get } from "react-hook-form";

export default function useGet(api) {
  const [products, setProducts] = useState([]);
  const getData = async (api) => {
    try {
      const data = await axios.get(api);
      setProducts(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData(api);
  }, []);

  return products;
}

// import axios from "axios";
// import { useEffect, useState } from "react";

// export default function useGet(api) {
//   const [products, setProducts] = useState([]);
//   async function getData(api) {
//     try {
//       const { data } = await axios.get(api);
//       setProducts(data.data);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   useEffect(() => {
//     getData(api);
//   }, []);

//   return products;
// }
