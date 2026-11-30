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
      .get('https://jsonplaceholder.typicode.com/posts', {
         timeout: 5000, // 5 seconds. See "Handling Timeouts" below for matching error handling
      })
      .then(function (response) {
         console.log(response);
      })
      .catch(function (error) {
         console.log(error);
      })
      .finally(function () {
         // always executed
      });
};