//  import { createContext } from "react";

// // const myContext = createContext();
//  export const myContext = createContext()
// export default myContext;


// import { createContext } from "react";
// import MyProvider from "./context/data/myContext";

// const myContext = createContext();
// export default myContext;  // ✅ only default export

import { createContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase/FirebaseConfig";

const myContext = createContext();

export function MyProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({ ...currentUser, role: "admin" }); // dummy role
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <myContext.Provider value={{ user, setUser, loading }}>
      {children}
    </myContext.Provider>
  );
}

export default myContext;

