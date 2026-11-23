export default function PostDemo() {

   function handleClick()
   {
      console.log("click");
   }

   return (
      <button onClick={handleClick}>
         Click me
      </button>
   );
}
