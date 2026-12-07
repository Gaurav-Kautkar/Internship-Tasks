
function Home(props) {
    return (
        <main className="home" id="home">

            <h2>Welcome to Student Portal</h2>

            <p>
                This is my first React application
                created using Vite.
            </p>

            <div className="student-card">

                <h3>Student Information</h3>

                <p>Name: {props.name}</p>

                <p>Course: {props.course}</p>

                <p>College: {props.college}</p>

            </div>

        </main>
    );
}

export default Home;
