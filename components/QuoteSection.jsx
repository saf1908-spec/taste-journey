import React from 'react';

const QuoteSection = ({ quote }) => {
    return (
        <div className="quote-section">
            <blockquote>
                {quote}
            </blockquote>
        </div>
    );
};

export default QuoteSection;