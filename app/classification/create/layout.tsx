"use client";

import Footer from "./components/Footer";
import Header from "./components/Header";
import { Provider } from "./context";

const CreateClassificationLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="h-[calc(100vh-60px)] flex justify-center">
      <Provider>
        <div className="flex flex-col max-w-[1120px] w-full">
          <Header />
          <div className="flex-1 overflow-y-scroll relative">{children}</div>
          <Footer />
        </div>
      </Provider>
    </div>
  );
};

export default CreateClassificationLayout;
