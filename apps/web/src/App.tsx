function App() {
    return (
        <div>
            <button
                onClick={async () => {
                    const res = await fetch('/api');
                    const data = await res.text();
                    console.log(data);
                }}
            >
                Click me
            </button>
        </div>
    );
}

export default App;
