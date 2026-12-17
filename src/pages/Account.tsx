import { MdAccountCircle } from "react-icons/md";
import DashBoardLayout from "../components/layout/DashboardLayout.tsx";
import { useTheme } from "../context/ThemeContext.tsx";
import { demoUser } from "../utils/demoUser.ts";

function Account() {
  const { theme } = useTheme();

  // DashboardLayout expects this callback; the account page doesn't need its data.
  const handleDataFromChild = () => {};

  return (
    <DashBoardLayout onSendData={handleDataFromChild}>
      <div className="flex flex-col gap-4">
        <div
          className={`flex items-center gap-2 ${theme == "dark" ? "bg-blue-800/20 text-white" : "bg-blue-100 text-black"} shadow-sm py-2 px-3 w-full rounded-lg`}
        >
          <MdAccountCircle size={40} />
          <div className="flex flex-col items-start text-sm">
            <p className="font-bold">{demoUser.role}</p>
            <p>{demoUser.name}</p>
          </div>
        </div>
        <p className={`text-sm ${theme == "dark" ? "text-gray-300" : "text-gray-600"}`}>
          This is a demo account. Anything you add is saved in your browser only.
        </p>
      </div>
    </DashBoardLayout>
  );
}

export default Account;
