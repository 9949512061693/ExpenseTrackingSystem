import React from 'react';

const StartCard = ({ icon: Icon, title, value, subtitle, bgColor, iconColor }) => (
    <div
        className={`rounded-2xl ${bgColor} p-6 text-white relative overflow-hidden group cursor-pointer transition-all hover:scale-105 hover:shadow-2xl`}
        role="button"
        tabIndex={0}
    >
        <div className="relative z-10">
            <div>
                className={`${iconColor} inline-flex p-3 rounded-xl mb-4 group-hover:rotate-12 transition-all duration-300`}
                aria-hidden="true"
                <Icon className="w-6 h-6" strokeWidth={2.5} />
            </div>

            <h3 className="text-3xl lg:text-4xl font-bold mb-1">{value}</h3>
            <p className="text-sm opacity-90 font-medium">{title}</p>

            {subtitle && (
                <p className="text-xs opacity-75 mt-1">{subtitle}</p>
            )}
        </div>
    </div >
);

export default StartCard;