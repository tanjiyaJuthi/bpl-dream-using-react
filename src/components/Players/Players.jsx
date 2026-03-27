import { use, useState } from 'react';
import SwitchButton from '../SwitchButton/SwitchButton';
import AvailablePlayersCard from './AvailablePlayersCard';
import SelectedPlayers from './SelectedPlayers';
import { toast } from 'react-toastify';

const Players = ({ playersPromise, coin, setCoin }) => {
    const playerData = use(playersPromise);

    const [selectedType, setSelectedType] = useState('available');
    const [selectedPlayers, setSelectedPlayers] = useState([]);

    const handleRemovePlayer = (player) => {
        const filteredPlayers = selectedPlayers.filter(
            (p) => p.playerName !== player.playerName
        );

        setSelectedPlayers(filteredPlayers);
        toast.success(`${player.playerName} removed successfully`);
    };

    const handleAddPlayer = (player) => {
        const alreadySelected = selectedPlayers.some(
            (p) => p.playerName === player.playerName
        );

        if (alreadySelected) {
            toast.error('Player already selected!');
            return;
        }

        setSelectedPlayers([...selectedPlayers, player]);
    };

    return (
        <div className="max-w-7xl px-4 mx-auto mt-21 text-[#131313]">

            <SwitchButton
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                playerData={playerData}
                selectedPlayer={selectedPlayers}
            />

            {selectedType === 'available' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6 mt-8">
                    
                    {(!playerData || playerData.length === 0) ? (
                        <div>
                            <h2>No Players Available</h2>
                        </div>
                    ) : (
                        playerData.map((player) => (
                            <AvailablePlayersCard
                                key={player.playerName}
                                player={player}
                                coin={coin}
                                setCoin={setCoin}
                                selectedPlayer={selectedPlayers}
                                setSelectedPlayer={setSelectedPlayers}
                                handleAddPlayer={handleAddPlayer} 
                            />
                        ))
                    )}
                </div>
            ) : (
                <div className="mt-8">
                    
                    {selectedPlayers.length === 0 ? (
                        <div className="h-100 flex items-center justify-center flex-col gap-4">
                            <h2 className="font-semibold text-xl">No Players Selected Yet</h2>
                            <p>Go to available tab to select player!</p>
                        </div>
                    ) : (
                        <SelectedPlayers
                            selectedPlayer={selectedPlayers}
                            handleRemovePlayer={handleRemovePlayer}
                            setSelectedType={setSelectedType}
                        />
                    )}
                </div>
            )}
        </div>
    );
};

export default Players;