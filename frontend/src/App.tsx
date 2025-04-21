import { Button } from "./components/Button";
import { useAlert } from "./hooks";

function App() {
    const { showAlert, AlertComponent, hideAlert } = useAlert();

    const handleShowAlert = () => {
        showAlert(
            <>
                <h2 className="text-lg font-semibold">Alert Title</h2>
                <p>This is the alert message content.</p>
                <Button type="button" variant="primary-m" onClick={hideAlert}>
                    Close
                </Button>
                <Button type="button" variant="link" onClick={hideAlert}>
                    Close
                </Button>
                <Button type="button" variant="primary-s" onClick={hideAlert}>
                    Close
                </Button>
                <Button type="button" variant="secondary-m" onClick={hideAlert}>
                    Close
                </Button>
                <Button type="button" variant="secondary-s" onClick={hideAlert}>
                    Close
                </Button>
                <Button type="button" variant="tertiary-m" onClick={hideAlert}>
                    Close
                </Button>
            </>
        );
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Welcome to the App</h1>
            <button
                onClick={handleShowAlert}
                className="mt-4 px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
                Show Alert
            </button>
            {AlertComponent()}
        </div>
    );
}

export default App;