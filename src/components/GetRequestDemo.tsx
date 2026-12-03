import { Button } from './ui/button'
import axios, { isCancel, AxiosError } from 'axios';

export default function GetRequestDemo() {
   return (
      <Button className="w-full max-w-sm absolute top-0 right-0 pointer-events-auto" onClick={getRequest}>
         GET Request
      </Button>
   );
}

function getRequest() {
   console.log("getRequest response: ");

   axios
      // .get('http://api.carburanti.dev.white3.it/v1/client/configuration', {
      // .get('https://jsonplaceholder.typicode.com/posts', {
      .get('http://localhost:8080/v1/aggregati/comunale/count/impianti.json', {
         timeout: 5000, // 5 seconds. See "Handling Timeouts" below for matching error handling
      })
      .then(function (response) {
         console.log(response.data.response);
         console.log(response.data.response[0].Totali);
      })
      .catch(function (error) {
         console.log(error);
      })
      .finally(function () {
         // always executed
      });
};