import { useRef, useState } from 'react';
import { Button } from './ui/button'

export default function ClickDemo() {

   const testRef = useRef(null);
   const [showTest, setShowTest] = useState(false);
   
   function test() {
      setShowTest(!showTest);
   }

   return (
      <>
         <Button className="w-full max-w-sm absolute top-0 right-0 pointer-events-auto" onClick={test}>
            Click me
         </Button>
         {showTest && <div ref={testRef} className="w-full max-w-sm h-[500px] absolute top-[100px] right-0 bg-green-500">TEST</div>}
      </>
   );
}
