import React, { useState } from 'react';

function VotingApp() {
    // JavaScript state variables using useState
    const [votesA, setVotesA] = useState(0);
    const [votesB, setVotesB] = useState(0);

    // JavaScript functions to handle vote buttons
    const voteForA = () => {
        setVotesA(votesA + 1);
    };

    const voteForB = () => {
        setVotesB(votesB + 1);
    };

    return (
        <div style={styles.container}>
            <h1>🗳️ Voting App</h1>

            <div style={styles.candidate}>
                <h2>Candidate A</h2>
                <p>Votes: {votesA}</p>
                <button onClick={voteForA}>Vote A</button>
            </div>

            <div style={styles.candidate}>
                <h2>Candidate B</h2>
                <p>Votes: {votesB}</p>
                <button onClick={voteForB}>Vote B</button>
            </div>

            <h3>
                {votesA === votesB
                    ? 'It’s a tie!'
                    : votesA > votesB
                        ? 'Candidate A is winning!'
                        : 'Candidate B is winning!'}
            </h3>
        </div>
    );
}

// Inline CSS styles using JavaScript object
const styles = {
    container: {
        textAlign: 'center',
        fontFamily: 'Arial',
        marginTop: '50px'
    },
    candidate: {
        margin: '20px',
        padding: '10px',
        border: '1px solid gray',
        borderRadius: '8px',
        display: 'inline-block',
        width: '200px'
    }
};

export default VotingApp;
