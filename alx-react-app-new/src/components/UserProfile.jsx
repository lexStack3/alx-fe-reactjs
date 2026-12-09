const UserProfile = (props) => {
    return (
        <div
            style={{
                border: '1px solid gray',
                padding: '10px',
                margin: '10px'
            }}
        >
            <h2 style={{ color: 'blue' }}>{props.name ?? "Alexander"}</h2>
            <p>Age: <span style={{ fontWeight: 'bold' }}>{props.age ?? 28}</span></p>
            <p>Bio: {props.bio ?? "Software Engineer"}</p>
        </div>
    )
}

export default UserProfile;