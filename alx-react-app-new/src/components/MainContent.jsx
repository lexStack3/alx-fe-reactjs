function MainContent({ children }) {
    return (
        <main style={{
            display: 'flex',
            justifyContent: 'center'
        }}>
            {children ?? (
                <p style={{
                    height: "400px",
                    backgroundColor: 'gray',
                    width: '700px',
                    display: 'flex',
                    alignItems: "center",
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: 'yellow',
                    borderRadius: '20px',
                    margin: '15px 0'
                }}>I love to visit New York, Paris, and Tokyo.</p>
            )}
        </main>
    );
};

export default MainContent;