import { Route, Router } from "./lib/router";
import { Home } from "./pages/Home.tsx";
import { Project } from "./pages/Project.tsx";

export default function App() {
    return (
        <Router>
            <Route path="/" element={<Home />} />
            <Route path="/:projectId" element={<Project />} />
        </Router>
    );
}
