import { useEffect, useState } from "react";

function AdvUseEffect() {
  const [update, setUpdate] = useState<boolean>(false);
  useEffect(() => {
    // Aquí se realiza all the procedimiento del useEffect
    /**
     * Process
     */

    return () => {
      /**
       * Esto se ejecuta  
       * una vez el componente se desmonta*/
      console.log("Clear useEffect");
    };
  }, [update]); 
  /**
   * esto último es un arreglo de variables que,
   * en caso de que alguna de ellas cambie, se vuelve 
   * a disparar el useEffect 
   **/ 
}

export default AdvUseEffect;
