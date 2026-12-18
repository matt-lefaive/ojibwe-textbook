import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson16 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 17'},
        { href: '17#dialogue', title: 'Dialogue'},
        { href: '17#vta-independent-neutral-positive', title: 'VTA Independent Neutral Positive' },
        { href: '17#topicality-hierarchy', title: 'Topicality Hierarchy'},
        { href: '17#verb-conjugation-slots', title: 'Verb conjugation slots'},
        { href: '17#next-steps', title: 'Next steps' },
        { href: '17#vta-verbs-in-this-lesson', title: 'VTA Verbs in this lesson'},
        { href: '17#other-verbs', title: 'Other verbs'},
        { href: '17#other-expressions', title: 'Other expressions'}
    ];

    const themeColors = ['#F7F73B', '#F5F59A'];

    const pagination = {
        next: {
            href: "/lesson/18",
            text: "Lesson 18"
        },
        prev: {
            href: '/lesson/16',
            text: 'Lesson 16'
        }
    };

    return (
        <>
            <LessonCSS main={themeColors[0]} accent={themeColors[1]}/>
            <div class='col-auto px-0'>
                <Sidebar links={sidebarLinks} background={themeColors[0]} />
            </div>
            <main class='col ps-md-2 pt-2'>
                <div class='container lesson-container' style={{ padding: '1em 2em 1em 2em' }}>
                    <div class="row">
                        {<PageButtons prev={pagination.prev} next={pagination.next} />}
                        <Title lesson='17' text='*****TITLE*****' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_17.mp3', '/assets/audio/Dialogue_17_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />
 
                        <table className='dialogue-table'>
                            <tr>
                                <td>A: Waa maamaa, geget baatayiinowag awesiinyag omaa! Oonh nashke, gookooko’oo niwaabamaa! Mamaangishkiinzhigwe! </td>
                                <td>A: Wow mom, there are really so many animals here! Oh look, I see an owl! His eyes are big! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Hoowa, geget! Gaye wiin, giganawaabamig! </td>
                                <td>B: Wow, really! And he too, he’s looking at you! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Nimaamaa, onzaam wawiyazhinaagozi a’aw gookooko’oo. Niwii-ashamaa!</td>
                                <td>A: Mom, that owl is too cute. I want to feed him! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Haha nindaanis, gaawiin mashi wii-wiisinisiin. Nashke dash, ginebigoog niwaabamaag ingiwedi! </td>
                                <td>B: Haha my daughter, he doesn’t want to eat yet. But look, I see snakes over there! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Aaah, zegendaagoziwag ingiw ginebigoog! Giganawaabamigonaanig! Giwii-amogonaanig! </td>
                                <td>A: Aaah, those snakes are scary! They are looking at us! They want to eat us! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin, onzaam babiiwizhiinyiwag. Bizaan igo eta gidaa-ganawaabamaanaanig.</td>
                                <td>B: No, they are too small. We can just watch them in peace. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Gaawiin! Makoons niwii-waabamaa! </td>
                                <td>A: No! I want to see a bear cub. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Hmm, giishpin ayaad ingoji makoons, mii imaa gaye ji-ayaad noozhek.</td>
                                <td>B: Hmm, if there’s a bear cub somewhere, there’s also a mama bear. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Hoowa! Makoons miinawaa noozhek, niwii-kanawaabamaag! </td>
                                <td>A: OK! A bear cub and a mama bear, I want to look at them! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Geget gosha zegendaagoziwag. Geget giwii-amogoog! </td>
                                <td>B: Now <i>they</i> are really scary! They really do want to eat you! </td>
                            </tr>
                        </table>

                        <h2 id='vta-independent-neutral-positive'>VTA Independent Neutral Positive</h2>

                        <p>We’ve put it off long enough. It’s time to teach the VTA conjugations. This is the verb chart that scares a lot of learners off. But if you’re on lesson 17, you’re probably in this too far to back out now. People often say that these conjugations are not as hard as they look at first. That’s true. They also say that there is a lot of internal logic to the system. That’s also true. But teachers vary on how much one should try to teach that logic, vs. just having learners memorize all these forms by rote memorization. As you might have guessed by now, we believe in both. You really can’t learn these without a lot of memorization, and the best way to do that is with SRS flashcards. At the same time, learning the logic helps you remember the forms. But the logic doesn’t make much sense at the beginning. So the combination approach is best. You memorize some, and then as you memorize the forms, you may start to see some of the logic. You hit on little mental tricks that help you remember them. And then that makes it easier to memorize more. Rote memorization and logical mastery of the system are two strategies that reinforce each other. Embrace them both. That said, our attempts to explain the logic of the conjugations necessarily get fairly technical. You may find it incomprehensible and off-putting. If that’s the case, don’t worry about it. You can learn these verb forms perfectly well by just memorizing them with flashcards. However, if you start to notice some regularities later on, you can check back to these notes to confirm them. </p>

                        <p>For convenience, we are showing the **entire** chart here, but we aren’t teaching about all of these forms in this lesson. Our explanation of VTAs is split over three lessons, each with its own dialog, and the ones that we teach first are the most important ones. </p>

                        <table className='full-border'>
                            <tr>
                                <td>
                                    1 → 1
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waaban<span style={{color: 'pink'}}>diz_</span>
                                </td>
                                <td>
                                    I see myself
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1 → 2
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>in</span>
                                </td>
                                <td>
                                    I see you (sg.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1 → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>aa</span>
                                </td>
                                <td>
                                    I see him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1 → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>imaan</span>
                                </td>
                                <td>
                                    I see the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1 → 2p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>ininim</span>
                                </td>
                                <td>
                                    I see you (pl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1 → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>aag</span>
                                </td>
                                <td>
                                    I see them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2 → 1
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}></span>
                                </td>
                                <td>
                                    you (sg.) see me
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2 → 2
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waaban<span style={{color: 'pink'}}>diz_</span>
                                </td>
                                <td>
                                    you (sg.) see yourself
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2 → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>aa</span>
                                </td>
                                <td>
                                    you (sg.) see him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2 → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>imaan</span>
                                </td>
                                <td>
                                    you (sg.) see him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2 → 1p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>imin</span>
                                </td>
                                <td>
                                    you (sg.) see us (excl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2 → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>aag</span>
                                </td>
                                <td>
                                    you (sg.) see them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3 → 1
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>wabaam<span style={{color: 'pink'}}>ig</span>
                                </td>
                                <td>
                                    s|he sees me
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3 → 2
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}ig></span>
                                </td>
                                <td>
                                    s|he sees you (sg.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3 → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}></span>waaban<span style={{color: 'pink'}}>dizo</span>
                                </td>
                                <td>
                                    s|he sees himself|herself
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3 → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>aan</span>
                                </td>
                                <td>
                                    s|he sees the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3 → 1p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igonaan</span>
                                </td>
                                <td>
                                    s|he sees us (excl.)                              
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3 → 21
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igonaan</span>
                                </td>
                                <td>
                                    s|he sees us (incl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3 → 2p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igowaa</span>
                                </td>
                                <td>
                                    s|he sees you (pl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3' → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igoon</span>
                                </td>
                                <td>
                                    the other (obv.) sees him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3' → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}></span>waaban<span style={{color: 'pink'}}>dizowan</span>
                                </td>
                                <td>
                                    the other (obv.) sees the other's self (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3' → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igowaan</span>
                                </td>
                                <td>
                                    the other (obv.) sees them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0 → 1
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igon</span>
                                </td>
                                <td>
                                    it (inan.) sees me
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0 → 2
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igon</span>
                                </td>
                                <td>
                                    it (inan.) sees you (sg.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0 → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igon</span>
                                </td>
                                <td>
                                    it (inan.) sees him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0 → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonini</span>
                                </td>
                                <td>
                                    it (inan.) sees the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0 → 1p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igomin</span>
                                </td>
                                <td>
                                    it (inan.) sees us (excl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0 → 21
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igomin</span>
                                </td>
                                <td>
                                    it (inan.) sees us (incl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0 → 2p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igonaawaa</span>
                                </td>
                                <td>
                                    it (inan.) sees you (pl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0 → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonaawaa</span>
                                </td>
                                <td>
                                    it (inan.) sees them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1p → 2
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoo</span>
                                </td>
                                <td>
                                    we (excl.) see you (sg.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1p → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>aanaan</span>
                                </td>
                                <td>
                                    we (excl.) see him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1p → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>imaanaan</span>
                                </td>
                                <td>
                                    we (excl.) see the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1p → 1p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waaban<span style={{color: 'pink'}}>dizomin</span>
                                </td>
                                <td>
                                    we (excl.) see ourselves (excl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1p → 2p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoom</span>
                                </td>
                                <td>
                                    we (excl.) see you (pl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    1p → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>aanannig</span>
                                </td>
                                <td>
                                    we (excl.) see them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    21 → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>aanaan</span>
                                </td>
                                <td>
                                    we (incl.) see him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    21 → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>imaanaan</span>
                                </td>
                                <td>
                                    we (incl.) see the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    21 → 21
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waaban<span style={{color: 'pink'}}>dizomin</span>
                                </td>
                                <td>
                                    we (incl.) see ourselves (incl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    21 → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>aanaanig</span>
                                </td>
                                <td>
                                    we (incl.) see them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2p → 1
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>im</span>
                                </td>
                                <td>
                                    you (pl.) see me
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2p → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>aawaa</span>
                                </td>
                                <td>
                                    you (pl.) see him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2p → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>imaawaa</span>
                                </td>
                                <td>
                                    you (pl.) see the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2p → 1p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>imin</span>
                                </td>
                                <td>
                                    you (pl.) see us (excl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2p → 2p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waaban<span style={{color: 'pink'}}>dizom</span>
                                </td>
                                <td>
                                    you (pl.) see yourselves (pl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    2p → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waaban<span style={{color: 'pink'}}>aawaag</span>
                                </td>
                                <td>
                                    you (pl.) see them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3p → 1
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igoog</span>
                                </td>
                                <td>
                                    they (anim.) see me
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3p → 2
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoog</span>
                                </td>
                                <td>
                                    they (anim.) see you (sg.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3p → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>aawaan</span>
                                </td>
                                <td>
                                    they (anim.) see the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3p → 1p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igonaanig</span>
                                </td>
                                <td>
                                    they (anim.) see us (excl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3p → 21
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igonaanig</span>
                                </td>
                                <td>
                                    they (anim.) see us (incl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3p → 2p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igowaa</span>
                                </td>
                                <td>
                                    they (anim.) see you (pl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    3p → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}></span>waaban<span style={{color: 'pink'}}>dizowag</span>
                                </td>
                                <td>
                                    they (anim.) see themselves (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0p → 1
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igonan</span>
                                </td>
                                <td>
                                    they (inan.) see me
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0p → 2
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igonan</span>
                                </td>
                                <td>
                                    they (inan.) see you (sg.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0p → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonan</span>
                                </td>
                                <td>
                                    they (inan.) see him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0p → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonini</span>
                                </td>
                                <td>
                                    they (inan.) see the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0p → 1p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igomin</span>
                                </td>
                                <td>
                                    they (inan.) see us (excl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0p → 21
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igomin</span>
                                </td>
                                <td>
                                    they (inan.) see us (incl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0p → 2p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igonaawaan</span>
                                </td>
                                <td>
                                    they (inan.) see you (pl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    0p → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonaawaan</span>
                                </td>
                                <td>
                                    they (inan.) see them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → 1
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>wabaam<span style={{color: 'pink'}}>igoo</span>
                                </td>
                                <td>
                                    someone sees me
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → 2
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>wabaam<span style={{color: 'pink'}}>igoo</span>
                                </td>
                                <td>
                                    someone sees you (sg.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → 3
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}></span>wabaam<span style={{color: 'pink'}}>aa</span>
                                </td>
                                <td>
                                    someone sees him|her
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → 3'
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}></span>wabaam<span style={{color: 'pink'}}>aawan</span>
                                </td>
                                <td>
                                    someone sees the other (obv.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → 1p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igoomin</span>
                                </td>
                                <td>
                                    someone sees us (excl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → 21
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoomin</span>
                                </td>
                                <td>
                                    someone sees us (incl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → 2p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoom</span>
                                </td>
                                <td>
                                    someone sees you (pl.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → 3p
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}></span>waabam<span style={{color: 'pink'}}>aawag</span>
                                </td>
                                <td>
                                    someone sees them (anim.)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    X → X
                                </td>
                                <td>
                                    <span style={{color: 'pink'}}></span>waaban<span style={{color: 'pink'}}>dizom</span>
                                </td>
                                <td>
                                    someone sees him|herself
                                </td>
                            </tr>
                        </table>

                        <p>Whew! 70 lines in this verb chart. It’s a lot to chew on, and it’s more than one mouthful. So you had better start slow. If you’re using the Anki resources provided with this course (and we hope you are), you will start out with all these words suspended. Typically, you might unsuspend the words from each lesson and start drilling as you go through the lessons. In this case, we recommend that you only unsuspend a few words at a time. Over time, as you memorize these forms using flashcards, you will start to get a sense of the underlying logic to the system. We will describe that logic here too, but you shouldn’t expect to master it all overnight. As you incrementally work your way through it, you can keep referring back to the explanations written here.</p>

                        <p>Our explanation of the system is based largely on technical papers published by linguists for linguists, but we aim to make it more accessible for the average language learner. We have also been heavily influenced by a series of Youtube videos made by Anishinaabemowin learner Rochelle Allan. Her explanations are similar to ours, so we recommend viewing her videos. We will attempt to convey the same information in written format. </p>

                        <p>One of the biggest difficulties about memorizing this large verb chart is that the way it is organized reflects the logic of English more than the logic that is inherent in Ojibwe. English is a language in which the grammar emphasizes subject and object, the doer of the action and the undergoer of the action, and word order plays a huge role. The doer comes before the undergoer. When you look at the beginning of this chart, in which the doer is always “I” (1st person singular), it seems confusing that the prefix keeps switching between <strong>ni-</strong> and <strong>gi-</strong>. Doesn’t <strong>ni-</strong> mean “I?” Yes it does, but in Ojibwe, the important thing for the prefix is not whether or not “I” is the doer of the action. There is a different logic at work. Time to explain it (finally!). </p>

                        <h2 id='topicality-hierarchy'>Topicality Hierarchy</h2>

                        <p>This concept, also known as “animacy hierarchy” has a checkered history in the teaching of Ojibwe. It is well understood and characterized by linguists, but many people feel that it is too technical or difficult to teach to language learners. Unfortunately, without understanding this, one has no hope of grasping the logic of VTA inflections, and one has to fall back on simply memorizing the chart, and continuing to organize the chart based on English logic. There’s an old saying “Nothing in biology makes sense except in light of evolution.” In Ojibwe grammar, we might say “Nothing about VTA inflection makes sense except in light of the topicality hierarchy.” So let’s shed some light on it. </p>

                        <p>The idea is that the different people involved in verbs have a natural “ranking,” or “hierarchy,” which helps determine what prefixes and suffixes are used on the verb. There are 13 grammatical” persons in Ojibwe, and you already know about them. We will list them here, and we will also include the Ojibwe pronouns corresponding to them. These numerical codes are used by linguists, and perhaps are falling out of favour in teaching compared to the Ojibwe pronouns nowadays, but writing out the pronouns on the flash cards and verb charts takes up a lot of space, so for now we still have the numerical codes in our course.</p>

                        <p>1 (I) - <strong>niin</strong>
                        <br/>2 (you) - <strong>giin</strong>
                        <br/>3 (s/he) - <strong>wiin</strong>
                        <br/>3’ (obviative) – <strong>godag</strong> (the other)
                        <br/>1p (exclusive we) - <strong>niinawind</strong>
                        <br/>21 (inclusive we) - <strong>giinawind</strong>
                        <br/>2p (you all) - <strong>giinawaa</strong>
                        <br/>3p (they anim) - <strong>wiinawaa</strong>
                        <br/>0 (it)
                        <br/>0p (they inanimate)
                        <br/>0’ (inanimate obviative)
                        <br/>0p’ (inanimate obviative plural)
                        <br/>X (‘someone’) – <strong>gekendaagozisig</strong> (the unknown)</p>

                        <p>In some dialects, there are 14, because there is also animate plural obviative, but in the dialect taught here animate obviative does not distinguish singular from plural. </p>

                        <p>The good news is that as far as the topicality hierarchy goes, plural is irrelevant. We can also forget about 0’ for now (we’ll explain why when we get to talking about inflections for 0). So that means we can collapse this down to fewer categories. Here they are, in the correct order of the hierarchy: </p>

                        <p>2 &gt; 1 &gt; X &gt; 3 &gt; 3’ &gt; 0</p> 

                        <p>When you are producing a VTA verb form, the first step is to consider who are the two “persons” involved. This is enough information to determine what the prefix is. Note: if there is only one person involved, then the verb in question is not a VTA, but rather a VII, VAI, or VTI. Once you have it in mind who the two persons are, you can start saying the verb - go ahead and start! You’ll figure out the verb form as you go, no need to think it all through in advance.</p>

                        <p>The rules for the prefixes are simple: 
                        <br/><strong>Gi</strong> - Used if the person “2” appears in the action, in any role. If they don’t, proceed to the next rule: 
                        <br/><strong>Ni</strong> - Used if the person “1” appears in the action, in any role, but “2” does not. </p>

                        <p>Let’s look at the meaning of this in practice. </p>

                        <p><strong>Giwaabamaa</strong> - You see h/. “You” is the doer, but it doesn’t matter, as long as “you” is present, we have to use <strong>Gi-</strong>.</p> 

                        <p><strong>Giwaabamig</strong> - S/he sees you.
                        <br/><strong>Giwaabamigowaag</strong> - They (anim) see you (pl). 
                        <br/><strong>Giwaabam</strong> - You see me. 
                        <br/><strong>Giwaabamin</strong> - I see you. </p>

                        <p>Of course, you don’t understand the suffixes yet, but the prefix should make sense here. As long as there is “you,” then the prefix is <strong>gi-</strong> and nothing else matters for determining the prefix. 
                        <br/>If there is no “you,” then we need to go down the hierarchy to the next person, 1, or “I.” </p>

                        <p><strong>Niwaabamaa</strong> - I see h/. 
                        <br/><strong>Niwaabamig</strong> – S/he sees me. </p>

                        <p>These forms both involve a 1st person, and no 2nd person, so the prefix must be <strong>ni-</strong>. If there were a 2nd person, then that outranks 1 on the hierarchy, and it would instead be <strong>gi-</strong>, and there would be no trace of <strong>ni-</strong>. </p>

                        <p>For a third person (when 2 and 1 are absent), we have the prefix <strong>o-</strong>. </p>

                        <p><strong>owaabamaan</strong> - S/he sees the other. 
                        <br/><strong>owaabamigowaan</strong> – The other sees them (anim).</p> 

                        <h2 id='verb-conjugation-slots'>Verb conjugation slots</h2>

                        <p>In this section of the lesson, we are going to do some analysis of the structure of the verb endings for VTA verbs. We will caution that this part is pretty abstract and theoretical, and many learners don’t find it very helpful. It may be better to just memorize the endings on the chart and not worry about breaking them down into smaller pieces. Feel free to skip this section if you are feeling that way. But if you are interested in breaking them down, since it might help you remember them, read on. </p>

                        <p>For understanding the rest of the verb, i.e. the suffixes, it is useful to examine the role of “slots” in the verb that Rochelle Allan introduced in her videos. She proposes that you can think of the parts of verbs as filling the following slots: </p>

                        <table className='verb-slots'>
                            <tr><td></td><td>verb</td><td></td><td></td><td></td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>The meaning of these slots is: </p>

                        <p>1a = person ranking higher on the hierarchy
                        <br/>2a = “theme sign” (will explain below)
                        <br/>1b = plural (or obviative) of the higher ranking person
                        <br/>2b = plural (or obviative) of the lower ranking person</p>

                        <p>The theme signs are the suffixes that help clarify “who did it to whom,” i.e. which person is the doer and which is the undergoer. As long as one of the people involved is the third person, and both are animate (no 0 involved), then the theme sign will generally be -aa- or -ig-.</p>

                        <p><strong>-aa-</strong> = “direct marker,” meaning the higher ranked person acts on the lower ranked person. 
                        <br/><strong>-ig-</strong> = “inverse marker,” meaning the reverse, the lower ranked person acts on the higher ranked person. </p>

                        <p>Let’s see an example: </p>

                        <table className='verb-slots'>
                            <tr><td>ni</td><td>waabam</td><td>aa</td><td></td><td></td><td></td><td>I see h/. (1 → 3)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>Since the highest ranking person in this verb is 1, the prefix has to be <strong>ni-</strong>. Then we have the verb. Then the theme sign. Since the other person is 3, the action goes 1 → 3; this is in the usual order of the hierarchy (since 1 outranks 3), so the direct theme sign <strong>-aa</strong> is used. Now, in this example, there are no plurals - both 1 and 3 are singular, so slots 1b and 2b are left blank. So now you have a complete explanation of <strong>niwaabamaa</strong>. </p>

                        <p>What if it’s the other way around? Just change the theme sign.</p>

                        <table className='verb-slots'>
                            <tr><td>ni</td><td>waabam</td><td>ig</td><td></td><td></td><td></td><td>I see h/. (1 → 3)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>Here, the action proceeds in the opposite direction of the hierarchy, so we need to use the inverse theme sign.</p> 

                        <p>Note: some linguists describe the inverse theme sign as actually being <strong>-igo-</strong>, but the final <strong>-o-</strong> disappears in many cases. Alternatively, it may be written as <strong>igw</strong> with the <strong>w</strong> disappearing. We will try to gloss over this, but note that in some conjugations you will see it as <strong>–igo-</strong>. </p>

                        <p>Now let’s look at adding some plurals. In the 1b slot, there are two suffixes that might appear. </p>

                        <p><strong>-naan-</strong>  indicates that the higher ranking person is plural and involves the speaker, i.e. it involves a “we.” It doesn’t matter whether that we is exclusive or inclusive, because that is expressed by the prefix, <strong>gi-</strong> for inclusive (includes 2) and <strong>ni-</strong> for exclusive (includes only 1). </p>

                        <p><strong>-waa-</strong> indicates that the higher ranking person is plural but doesn’t include the speaker, so it is either 3p (they) or 2p (you all). </p>

                        <p>So now you should be able to understand: </p>

                        <table className='verb-slots'>
                            <tr><td>ni</td><td>waabam</td><td>igo</td><td>naan</td><td></td><td></td><td> S/he sees us (excl). (3 → 1p)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>The 3rd person is singular, and is the lower ranking, so slot 2b is still blank. </p>

                        <table className='verb-slots'>
                            <tr><td>gi</td><td>waabam</td><td>igo</td><td>waa</td><td></td><td></td><td>S/he sees you (pl) (3 → 2p)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>Here, the <strong>-igo-</strong> form is used, because it sounds better. Note.</p>

                        <p>You may be wondering, how do we know there is the 3rd person involved? None of these pieces explicitly mark 3 as a person. Partially, it’s process of elimination. The rules don’t indicate the involvement of anyone else, so we are left with 3 as a sort of default. But also, the information is implied by the theme sign. When you have interactions between 1 and 2, with no 3 involved, then we will start using some other theme signs besides <strong>-aa-</strong> and <strong>-ig-</strong>. But we have a bit more material to get through before we talk about that. </p>

                        <p>Now let’s turn our attention to slot 2b. This marks plurality for the lower ranking person, and it is basically just <strong>-g-</strong> when the person is plural, although sometimes it shows up as <strong>-ig-</strong> to sound better. For example:</p> 

                        <table className='verb-slots'>
                            <tr><td>ni</td><td>waabam</td><td>aa</td><td></td><td>g</td><td></td><td>I see them (anim). (1 → 3p)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>Here, the higher ranked is singular, so 1b is blank. </p>

                        <table className='verb-slots'>
                            <tr><td>ni</td><td>waabam</td><td>aa</td><td>naan</td><td>ig</td><td></td><td>We (excl) see them (anim). (1p → 3p)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>Here both are plural, so 1b and 2b are both filled. Since we can’t pronounce <strong>naan + g</strong> (we can write <strong>naang</strong> but that would be pronounced with the <strong>ng</strong> sound), we add <strong>-ig</strong> instead of just <strong>-g</strong> in slot 2b. </p>

                        <p>Another example:</p>

                        <table className='verb-slots'>
                            <tr><td>gi</td><td>waabam</td><td>aa</td><td>waa</td><td>g</td><td></td><td>You (pl) see them (anim). (2p → 3p)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p><br/></p>

                        <table className='verb-slots'>
                            <tr><td>gi</td><td>waabam</td><td>igo</td><td>waa</td><td>g</td><td></td><td>They (anim) see  you (pl). (3p → 2p)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>
                        
                        <p><b>The -oog ending</b>
                        <br/>One more nuance to these conjugations is what happens when you need to combine the theme sign <strong>-ig-</strong> in slot 2a with the lower-ranked plural ending <strong>-g</strong> in slot 2b. Simply stacking them together would produce <strong>*-igg</strong> which is not something pronounceable in Ojibwe. Therefore, we add an <strong>-oo</strong> so the final ending is <strong>-oog</strong>.</p>

                        <p><b>Example:</b></p> 

                        <table className='verb-slots'>
                            <tr><td>gi</td><td>waabam</td><td>ig</td><td></td><td>oog</td><td></td><td>They (anim) see  you. (3p → 2)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <h2 id='next-steps'>Next steps</h2>

                        <p>Thus far, we have explained all conjugations involving these combinations of subject and object</p>

                        <p>1 → 3
                        <br/>3 → 1
                        <br/>2 → 3
                        <br/>3 → 2</p>

                        <p>This includes plurals (1p, 21, 2p, 3p) but no obviatives (3’), inanimates (0), or the “someone” forms (X), which function like the passive voice does in English. At this point, we recommend that you go into your card browser in Anki and enable all the forms that we have covered so far. In the next lessons, we will go further and explain more combinations, and you can enable those when the time is right. You should drill these forms on a daily basis, and periodically look back over this lesson for the explanations. Gradually with the combination of rote memorization with the flashcards, and reviewing the logic of the system, it will become easier and easier to produce these forms. </p>

                        <p>We also note that there are some variations in these verb forms for certain verb types. To help you learn those variations, we’ve included various verbs in the flashcards. Besides <strong>waabam</strong>, which is a very “normal” verb, we have included the following verbs: </p>

                        <p><strong>bizindaw</strong> – listen to h/. The conjugation of this verb is representative of all VTA’s ending in <strong>-aw</strong>. The main difference is that for some forms ending in <strong>-in</strong> for <strong>waabam</strong>, the letters <strong>aw + in</strong> coalesce into <strong>-oon</strong>, so for example “You listen to me” is <strong>gi + bizindaw + in = gibizindoon</strong>. </p>

                        <p><strong>miizh</strong> – give (it) to h/. In this one, the sound <strong>zh</strong> changes to <strong>n</strong> in most of the forms. This is similar to the verb <strong>mawadish</strong> – visit h/, in which the <strong>sh</strong> changes to an <strong>s</strong> in many forms, although we didn’t include that verb. The sound <strong>zh</strong> which sometimes shows up as <strong>n</strong> instead, is often written by Ojibwe linguists as <strong>N</strong>. </p>

                        <p>You can see some full charts on this helpful grammar page from Rand Valentine: 
                        <a href='https://ojibwegrammar.langsci.wisc.edu/Grammar/HTMLParadigms/vta.htm'>https://ojibwegrammar.langsci.wisc.edu/Grammar/HTMLParadigms/vta.htm</a></p>

                        <p>You’ll see the /N/-Final words conjugated there like <strong>miizh</strong>, and also the /S/-Final words like <strong>mawadish</strong>. </p>

                        <p><strong>izhi</strong> – say to h/. This verb is probably the most “irregular” verb in the language. It’s a lot like <strong>miizh</strong> in that the <strong>zh</strong> changes to <strong>n</strong>, but it’s also got the extra peculiarity that whenever you would have the inverse theme sign <strong>-ig-</strong>, the verb stem <strong>in-</strong> just completely disappears, so for example, when you say “s/he says to me,” instead of <strong>*nindinig</strong>, it’s just <strong>nindig</strong>. We won’t explain all the endings of these verbs one by one – you will learn them from the flashcards. </p>

                        <h3 id='vta-verbs-in-this-lesson'>VTA Verbs in this lesson</h3>

                        <p>This lesson includes: 
                        <strong>waabam</strong> - see h/
                        <strong>ganawaabam</strong> - look at h/
                        <strong>asham</strong> - feed h/, feed (it) to h/ (see lesson 7 for notes about direct and indirect objects)
                        <strong>amo</strong> - eat h/</p>

                        <p>The last verb <strong>amo</strong> is a bit funny for two reasons. First, of all, it’s part of a family of three verbs that look nothing like each other: 
                        <br/><strong>wiisin</strong> - s/he eats, VAI (no object specified)
                        <br/><strong>miijin</strong> - eat it, VTI (eating an inanimate object)
                        <br/><strong>amo</strong> - eat h/, VTA (eating an animate being or a person)
                        <br/>Second, the <strong>o</strong> at the end of <strong>amo</strong> behaves a bit weird. Sometimes it turns into a <strong>w</strong> as in 
                        <br/><strong>nindamwaa</strong> - I eat h/
                        <br/>This is not unusual, there are many cases in Ojibwe where <strong>o</strong> turns into <strong>w</strong>. You can imagine it would be difficult to pronounce <strong>*nindamoaa</strong>. Something has to change to make it pronounceable. </p>

                        <p>Besides this, the <strong>o</strong> can’t be directly combined with the <strong>-ig-</strong> theme sign either. So we have: </p>

                        <p><strong>nindamog</strong> - s/he eats me. Just applying the theme sign, we would get <strong>*nindamoig</strong>, but since the <strong>oi</strong> combination never happens in Ojibwe, the <strong>o</strong> just disappears and we get <strong>nindamog</strong>.</p> 

                        <h2 id='other-verbs'>Other verbs:</h2> 

                        <p><strong>baatayiino</strong> VAI – there is much of it. Or in plural, <strong>baatiyinowag</strong> – there are many of them.</p>  

                        <p><strong>Mamaangishkiinzhigwe</strong> VAI – his/her eyes are big. 
                        <br/>Yes, Ojibwe has a single word for "his eyes are big." Let's unpack this one. First of all, this is kind of an emphatic form; the more basic word for "his eyes are big" would be <strong>mangishkiinzhigwe</strong>. But our native speaker here felt that the word in the dialog should be a little more emphatic, and to make it so, he employed what we call "reduplication" – duplicating the first syllable, from <strong>ma-</strong> to <strong>mamaa-</strong>. Reduplication happens in many contexts in Ojibwe – sometimes it is just emphatic, sometimes for an action it implies doing that action over and over. For example, <strong>bangishin</strong> = s/he falls; <strong>babangishin</strong> = s/he falls repeatedly (perhaps when you're talking about someone staggering home after a big night out). Sometimes a short vowel gets lengthened, as in this case from <strong>ma-</strong> to <strong>maa-</strong>, and sometimes it even changes – you'll have to pick up the nuances as you learn, as describing all the variation is beyond the scope of this course. </p>

                        <p>Now, let's keep unpacking <strong>mangishkiinzhigwe</strong>. We could also say <strong>Michaaniwan oshkiinzhigoon</strong>, which is very literally "his eyes are big," but it's more natural to use this special verb. It's not too difficult to memorize though, as its meaning comes directly from its parts. <strong>Mangi-</strong> is an initial word part meaning "big" that shows up in dozens of words – check the OPD for examples. And "his eye" is <strong>oshkiinzhig</strong>. The <strong>o-</strong> beginning is for a third-person possessor (there is no simple way to say "an eye" in the abstract), so the root for "eye" is <strong>shkiinzhigw</strong>, (that's one of those vanishing w's at the end of the root), and the simple verb ending <strong>-e</strong> turns it into one big verb, <strong>mangishkiinzhigwe</strong>. </p>

                        <h2 id='other-expressions'>Other expressions:</h2> 

                        <p><b>Nashke</b> - This means something like “look here! look at this!” But it’s just an interjection, not a verb. If it were a verb, it would have to be in the imperative form (a command), and we haven’t taught that yet. <b>Nashke</b> is just a fixed expression to call someone’s attention to something, so it’s a convenient way for us to say “look” before we teach the imperative forms. </p>

                        <p><strong>Gaawiin mashi</strong> - “Not yet.” The word <strong>mashi</strong> is just like the English word “yet.” It is usually used in negative statements, just like “not yet,” or in questions, like <strong>Mashi na gigii-wiisin?</strong> - Did you eat yet? </p>

                        <p><strong>mii imaa gaye ji-ayaad noozhek</strong>. There are two things to mention about this sentence. First, the word <strong>noozhek</strong> - a female bear, sow. It doesn’t exactly mean “mama bear,” but that seemed like the most natural translation. The basic word for bear is <strong>makwa</strong>. We can add an initial word part <strong>noozhe-</strong> that means “female.” So a female bear is <strong>noozhe-makwa</strong>, but over time that has come to be shortened to <strong>noozhek</strong>. Similarly, there is a short word for a male bear, <strong>naabek</strong>. The initial <strong>(n)aabe-</strong> means “male” (the <strong>n</strong> being used by some speakers, not others). So <strong>naabek</strong> is possibly a shortening of <strong>naabe-makwa</strong>, although that is not really a common term. Instead, there is a longer form related to the initial <strong>ayaabe-</strong> meaning “a buck” (a male deer). From this came the term <strong>ayaabe-makwa</strong>, meaning a male bear. </p>

                        <p>Second, let’s explain <strong>ji-ayaad</strong>. <strong>Ayaad</strong> is the Conjunct form of <strong>ayaa</strong> - a VAI meaning “there is, there are (something animate)”. If we put this in the Independent future form to say “There will also be a mama bear,” we would say <strong>Gaye da-ayaa noozhek</strong>. Since this sentence starts with <strong>mii</strong>, it uses a conjunct verb form, so we have <strong>ayaad</strong>. But another thing that happens in the conjunct is that <strong>da-</strong> changes to <strong>ji-</strong>. There is some variation across dialects here, and some speakers would keep the <strong>da-</strong> as <strong>da-</strong> and not change it to <strong>ji-</strong>. </p>

                        <p>The variations of these preverbs are pretty complicated, even within one dialect but especially when you start comparing dialects. It's documented here: </p>

                        <p><a href='https://ojibwe.lib.umn.edu/main-entry/da-pv-tns'>https://ojibwe.lib.umn.edu/main-entry/da-pv-tns</a></p>

                        <p>You don’t need to worry too much about this. If you are fortunate enough to have proficient speakers to practice with, you will settle into whichever usage they have. For now, just be aware that <strong>da-</strong> and <strong>ji-</strong> have a very similar function, and speakers vary about when they use each form.</p> 

                        <p><strong>babiiwizhiinyiwag</strong> – This verb you will find in the dictionary exactly as it is written here, e.g.
                        <br/><a href='https://ojibwe.lib.umn.edu/main-entry/babiiwizhiinyiwag-vai'>https://ojibwe.lib.umn.edu/main-entry/babiiwizhiinyiwag-vai</a>
                        <br/>This is a bit unusual in that it is a plural form, for "They (animate) are small, are tiny." Usually VAI verbs (and verbs in general) are found in the dictionary under their singular form. This is a case where the verb is basically inherently plural. It is used frequently to describe berries, and perhaps other small objects like buttons, pebbles, depending on whether they are animate or inanimate. The inanimate counterpart <strong>babiiwaawan</strong> is also inherently plural. You could imagine a singular form, <strong>babiiwaa</strong>, but this is never used. There are a few "inherently plural" verbs in Ojibwe. Another common case is verbs that involve doing something in pairs or a larger number. For example: 
                        <br/><strong>niizhoobiwag</strong> – two of them sit together. 
                        <br/><strong>niisoobiwag</strong> – three of them sit together. 
                        <br/><strong>naanoobiwag</strong> – five of them sit together. 
                        <br/>Obviously, these forms would be meaningless in the singular, as it takes more than one person to sit together. </p>

                        <p><strong>ingiwedi</strong> – that over there, those over there. Note that this is a "northern" form preferred by our speaker. A more southern form would be <strong>iniwedi</strong>. These demonstrative pronouns vary enormously across closely related dialects, so you need to learn them specifically for the dialect you are studying. </p>

                        <p>Here is a list of very "standard" ones used in Southern Minnesota: 
                        <br/><a href='https://ojibwegrammar.langsci.wisc.edu/Grammar/HTMLParadigms/prdemonstrative.htm'>https://ojibwegrammar.langsci.wisc.edu/Grammar/HTMLParadigms/prdemonstrative.htm</a></p>

                    </div>
                </div>
            </main>
        </>
    );
};

export default lesson16;