import React from 'react';
import { MdOutlineDeleteOutline } from "react-icons/md";

const SelectedPlayers = ({
    selectedPlayer,
    handleRemovePlayer,
    setSelectedType
}) => {
    // console.log(selectedPlayer);
    
    return (
        <div>
            { selectedPlayer.map((player) => (
                <div 
                    key={player.playerName}
                    className="flex items-center gap-4 p-2 border border-gray-300 rounded-lg mb-6"
                >
                    <img src={player.image} alt={player.playerName} className="w-12 h-12 rounded-lg object-cover" />

                    <div className="flex justify-between items-center  w-full p-6">
                        <div>
                            <h4 className="font-bold ">{player.playerName}</h4>
                            <p className="font-small text-gray-500 text-[12px]">{player.battingStyle}</p>
                        </div>

                        <button
                            onClick={() => handleRemovePlayer(player)}
                            className="text-red-500 hover:text-red-700"
                        >
                            <MdOutlineDeleteOutline size={20} />
                        </button>
                    </div>
                </div>
            ))}

            <div className="border border-gray-300 p-2 inline-block rounded-2xl">
                <button 
                    onClick={() => setSelectedType('available')}
                    className="btn border-0 text-black font-bold bg-[#E7FE29] rounded-xl shadow-none">
                    Add More Player
                </button>
            </div>
        </div>
    );
};

export default SelectedPlayers;