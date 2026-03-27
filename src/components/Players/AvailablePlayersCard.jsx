import React, { useState } from 'react';
import { FaUserAlt } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";
import { toast } from 'react-toastify';

const AvailablePlayersCard = ({
    player, 
    coin, 
    setCoin, 
    selectedPlayer, 
    setSelectedPlayer
}) => {
    const [isSelected, setIsSelected] = useState(false);

    const handleChoosePlayer = () => {
        let newCoin = coin  - player.price;

        if (newCoin >= 0) {
            toast(`${player.playerName} is Selected!`);

            setCoin(newCoin);
        } else {
            toast(`Don't have enough coin to buy  player!`);

            return;
        }

        setIsSelected(true);

        setSelectedPlayer([...selectedPlayer, player]);
    };

    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm rounded-xl">
                <figure className="px-6 pt-6">
                    <img src={player.image} alt={player.playerName} className="w-full rounded-xl" />
                </figure>
                
                <div className="card-body">
                    <h2 className="card-title font-semibold text-[20px]">
                        <FaUserAlt /> {player.playerName}
                    </h2>

                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-[#898989]">
                            <FaFlag /> {player.countryOrigin}
                        </p>
                        
                        <div className="py-2 px-4 font-normal text-[14px] text-[#131313] bg-[#131313]/5 rounded-lg">{player.playerType}</div>
                    </div>

                    <div className="divider"></div>

                    <div className="font-bold text-normal space-y-4">
                        <div>Rating</div>

                        <div className="flex justify-between">
                            <p>{player.battingStyle}</p>

                            <p className="text-right text-[#131313]/70 font-normal">{player.bowlingStyle}</p>
                        </div>

                        <div className="flex justify-between items-center">
                            <p>Price: ${player.price}</p>

                            <button
                                onClick={handleChoosePlayer}
                                className="btn btn-active font-normal text-[14px] bg-transparent border border-gray-300"
                                disabled={isSelected}>
                                {
                                    isSelected
                                    ? 'Selected'
                                    : 'Choose Player'
                                }
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AvailablePlayersCard;