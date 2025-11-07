import React, { useState } from 'react';
import backgroundImage from '../assets/image3.jpg'; 

function CreateGroup() {
    const [groupName, setGroupName] = useState('');
    const [members, setMembers] = useState(['']); 

    const handleMemberChange = (index, event) => {
        const newMembers = [...members];
        newMembers[index] = event.target.value;
        setMembers(newMembers);
    };

    const addMember = () => {
        setMembers([...members, '']); 
    };

    const createGroup = () => {
        console.log('Creating group:', groupName, members);
    };

    return (
        <div 
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                padding: '20px',
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
                color: 'white', 
            }}
        >
            <h1>Create Travel Group</h1>
            <input 
                type="text" 
                placeholder="Group Name" 
                value={groupName} 
                onChange={(e) => setGroupName(e.target.value)} 
                style={{
                    padding: '10px', 
                    width: '300px', 
                    borderRadius: '5px', 
                    border: '1px solid #ccc',
                    backgroundColor: 'rgba(255, 255, 255, 0.7)' 
                }}
            />
            <h2>Add Members</h2>
            {members.map((member, index) => (
                <div key={index}>
                    <input
                        type="text"
                        placeholder="Member Name"
                        value={member}
                        onChange={(event) => handleMemberChange(index, event)}
                        style={{
                            padding: '10px', 
                            width: '300px', 
                            borderRadius: '5px', 
                            border: '1px solid #ccc',
                            backgroundColor: 'rgba(255, 255, 255, 0.7)'
                        }}
                    />
                </div>
            ))}
            <div style={{ marginTop: '20px' }}>
                <button 
                    onClick={addMember} 
                    style={{
                        padding: '10px 20px', 
                        backgroundColor: '#007BFF', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px', 
                        cursor: 'pointer',
                        marginBottom: '10px'
                    }}
                >
                    Add Member
                </button>
            </div>
            {/* Display the members list */}
            {members.length > 0 && (
                <div>
                    <h3>Members:</h3>
                    <ul>
                        {members.map((member, index) => (
                            <li key={index}>{member}</li>
                        ))}
                    </ul>
                </div>
            )}
            {/* Move the "Create Group" button outside the conditional block */}
            <div>
                <button 
                    onClick={createGroup} 
                    style={{
                        padding: '10px 20px', 
                        backgroundColor: '#28a745', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px', 
                        cursor: 'pointer',
                        marginTop: '10px'
                    }}
                >
                    Create Group
                </button>
            </div>
        </div>
    );
}

export default CreateGroup;