import React from "react";
import { v1 as uuid } from "uuid";

const CreateRoom = (props) => {
    function create() {
        const id = uuid();
        props.history.push(`/room/${id}`);
    }

    return (
        <button onClick={create}>Create room</button>
    );
};

export default CreateRoom;

# updated 2024-05-03T08:50:23

# updated 2026-01-13T08:30:48

# updated 2025-08-18T22:45:56
