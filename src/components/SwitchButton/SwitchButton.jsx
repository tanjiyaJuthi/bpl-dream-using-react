import React from 'react';

const SwitchButton = ({
    selectedType, 
    setSelectedType, 
    playerData,
    selectedPlayer
}) => {
    return (
        <div className="flex justify-between">
            <h2 className="font-bold text-normal md:text-[20px] lg:text-[28px]">
                {
                    selectedType === 'available'
                    ? 'Available Players'
                    : `Selected Players (${selectedPlayer.length}/${playerData.length})`
                }
            </h2>
            
            <div className="flex font-normal text-[#131313]/60">
                <button
                    onClick={() => setSelectedType('available')}
                    className={`btn rounded-l-xl rounded-r-none ${selectedType === 'available' ? 'bg-[#E7FE29]' : 'bg-transparent'} `}
                >
                    Available
                </button>

                <button
                    onClick={() => setSelectedType('selected')}
                    className={`btn rounded-r-xl rounded-l-none ${selectedType === 'selected' ? 'bg-[#E7FE29]' : 'bg-transparent'}`}>
                    Selected ({selectedPlayer.length})
                </button>
            </div>
        </div>
    );
};

export default SwitchButton;