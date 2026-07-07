import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function MainLayout() {
    return (
        <div className="flex">

            <Sidebar />

            <main className="flex-1 ml-64 bg-slate-100 min-h-screen">
                <Outlet />
            </main>

        </div>
    );
}

export default MainLayout;