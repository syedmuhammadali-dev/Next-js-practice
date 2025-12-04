//  Main layout file...!

"use client";

import react from "react";
import store from "./redux/store";
import { Provider } from "react-redux";

const RootLayout = ({ children }) => {
  return (
    <html lang="en">
      <body>
        {/* provider is used to connect react app to redux */}
        <Provider store={store}>{children}</Provider>
        {/* store ka attribute batata hai konsa store hai redux ka jahan redux ka components rakha hain */}
      </body>
    </html>
  );
};

export default RootLayout;
