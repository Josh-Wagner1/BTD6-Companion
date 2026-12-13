import React from 'react';
import { Link } from "react-router";
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import EventBox from '../components/EventBox.jsx';

import UpdateArt from '../assets/updateArt/v57.webp';

const images = import.meta.glob(
    '../assets/pageIcons/*.{png,jpg,jpeg,svg,webp}',
    {
        eager: true,
        import: 'default'
    }
);

const Home = () => {
    return (
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">
                <div className="panel">
                    <h2 className="panel-heading">News</h2>
                    <div className="panel-content headline-layout">
                        <div className="headline-item">
                            <div>
                                <p>6th October 2026: <a href='https://www.reddit.com/r/btd6/comments/1wzgvfn/bloons_td_6_v570_update_notes/'>BTD6 Version 57.0 </a> is out!</p>
                                <ul>
                                    <li> NEW S.P.I.D.E.R Monkey</li>
                                    <li>InstaMonkeys Overhaul</li>
                                    <li> NEW Hero: Dan DeMonkey</li>
                                </ul>
                                <p>4th August 2026: <a href='https://www.reddit.com/r/btd6/comments/1vfommu/update_bloons_td_6_v560_update_notes/'>BTD6 Version 56.0 </a> is out!</p>
                                <ul>
                                    <li> NEW Skywarden</li>
                                    <li> NEW Power Pro: Portable Lake</li>
                                </ul>
                                <p>3rd June 2026: <a href='https://www.reddit.com/r/btd6/comments/1tv9904/bloons_td_6_v550_update_notes/'>BTD6 Version 55.0 </a> is out!</p>
                                <ul>
                                    <li> NEW Hero: Dan DeMonkey</li>
                                </ul>
                            </div>
                            <img src={UpdateArt} alt='Update Art'></img>
                        </div>
                    </div>
                </div>

                <div className="panel">
                    <h2 className="panel-heading">Browse</h2>

                    <div className="panel-content grid-layout">
                        <Link to="/Monkeys">
                            <div className="grid-item grid-item--icon">
                                <img src={images['../assets/pageIcons/Monkeys.png']} alt="Monkeys"></img>
                                <p>Monkeys</p>
                            </div>
                        </Link>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Heroes.png']} alt="Heroes"></img>
                            <p>Heroes</p>
                        </div>
                        <Link to="/Powers">
                            <div className="grid-item grid-item--icon">
                                <img src={images['../assets/pageIcons/Powers.png']} alt="Powers"></img>
                                <p>Powers</p>
                            </div>
                        </Link>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Maps.png']} alt="Maps"></img>
                            <p>Maps</p>
                        </div>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Cosmetics.png']} alt="Cosmetics"></img>
                            <p>Cosmetics</p>
                        </div>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Achievements.png']} alt="Achievements"></img>
                            <p>Achievements</p>
                        </div>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Knowledge.png']} alt="Knowledge"></img>
                            <p>Knowledge</p>
                        </div>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Teams.png']} alt="Events"></img>
                            <p>Events</p>
                        </div>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Legends.png']} alt="Legends"></img>
                            <p>Legends</p>
                        </div>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Quests.png']} alt="Quests"></img>
                            <p>Quests</p>
                        </div>
                        <div className="grid-item grid-item--icon">
                            <img src={images['../assets/pageIcons/Rounds.png']} alt="Rounds"></img>
                            <p>Roundsets</p>
                        </div>
                        <Link to="/GiftCodes">
                            <div className="grid-item grid-item--icon">
                                <img src={images['../assets/pageIcons/GiftCodes.png']} alt="GiftCodes"></img>
                                <p>Gift Codes</p>
                            </div>
                        </Link>
                    </div>
                </div>

                <EventBox />
            </div>

            
            <Footer />
        </div>
    )
}

export default Home
