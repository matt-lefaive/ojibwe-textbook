import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson13 = () => {
    const sidebarLinks = [
        { title: "Lesson 13", href: null },
        { title: "Dialogue", href: "13#dialogue" },
        { title: "Grammar Notes", href: "13#grammar-notes" },
        { title: "VAI Independent Neutral Positive", href: "13#vai-independent-neutral-positive" },
        { title: "Declension of NAD - Noun animate dependent", href: "13#declension-of-nad" },
        { title: "Inanimate noun possession", href: "13#inanimate-noun-possession" },
        { title: "NID - Noun Inanimate Dependent", href: "13#nid-noun-inanimate-dependent"},
        { title: "Plural possessives", href: "13#plural-possessives" },
        { title: "Number verbs", href: "13#number-verbs" },
        { title: "Additional notes", href: "13#additional-notes" }
    ];

    const themeColors = ['orange', 'navajowhite'];

    const pagination = {
        next: {
            href: "/lesson/14",
            text: "Lesson 14"
        },
        prev: {
            href: '/lesson/12',
            text: 'Lesson 12'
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
                        <Title lesson='13' text='*****TITLE*****' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_13.mp3', '/assets/audio/Dialogue_13_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />

                        <table className="dialogue-table">
                            <tr>
                                <td>A: Babaamaadizii-makak gidayaan! Aaniindi ezhaayan?</td>
                                <td>A: You have a suitcase! Where are you going?</td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>B: Niimi’idiwining nindizhaa. Giin dash? Gaye giin na gidizhaa iwidi niimi’idiwining?</td>
                                <td>B: I’m going to the powwow. How about you? Are you going there too, to the powwow?</td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>A: Miinange! Waabang dash ninga-izhaamin.</td>
                                <td>A: Of course! But we’re going tomorrow. </td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>B: Giin ina eta? </td>
                                <td>B: Are you going alone? (Just you?)</td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>A: Gaa, nimaamaa, nimbaabaa, nimisenh, onaabeman gaye, niikaan Larry, omisenyan Sarah’an, gaye.. gaye… hmmm, ganabaj niniizhwaachimin, gaawiin ganabaj awiiya niwanenimaasiin…</td>
                                <td>A: No, my mom, my dad, my older sister, her husband too, my friend Larry, his older sister Sarah, and also… and also… hmm, I think we are seven, I don’t think I’m forgetting anyone…</td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>B: Giin dash? Giwanenindiz!</td>
                                <td>B: What about you? You’re forgetting yourself!</td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>A: Hahah, enh, niin! Gaye niin niimi'idiwining ninga-izhaa!</td>
                                <td>A: Haha, yes, me! I am also going to the powwow. </td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>B: Hoowa! Gakina go giinawaa maamawi gidizhaam?</td>
                                <td>B: Great! You are all going together? </td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>A: Ninga-niizhodaabaanemin.</td>
                                <td>A: We’re going in two cars.</td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>B: Ahaaw. Aaniin apii ge-dagoshineg?</td>
                                <td>B: OK. When are you arriving?</td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>A: Niin, nimaamaa, nimbaabaa gaye, nindoodaabaaning ninga-boozimin. Niizho-diba’iganek ninga-dagoshinimin. Niiyo-diba’iganek dash da-dagoshinoog ingiw aanind.</td>
                                <td>A: Me, my mom, and my dad, we’re going in my car. We’re arriving at 2. The others are arriving at 4.</td>
                            </tr>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>B: Onizhishin sa! Giga-waabamininim iwidi!</td>
                                <td>B: Sounds good! I’ll see you (all) there!</td>
                            </tr>
                        </table>

                        <h2 id="grammar-notes">Grammar notes.</h2>
                        <p>
                            Today’s lesson will introduce full verb charts for three VAI verbs, all of which conjugate similarly and should teach general patterns that you can use for nearly any VAI verbs that you encounter. We’ve used many of the forms in the dialog, and you’ve seen some of them before. Recall that VAI stands for “Verb Animate Intransitive.” So these are verbs with animate subjects (typically people but not always) and no objects.    
                        </p>

                        <h2 id="vai-independent-neutral-positive">VAI Independent Neutral Positive</h2>
                        <p>A reminder what these terms mean: </p>
                        <p> <i>Independent</i>: The basic plain “A” form, not Conjunct or Imperative. 
                            <br/><i>Neutral</i>: Not preterite, dubitative, or preterite dubitative. We will still be sticking with Neutral forms for several more lessons. The other forms are for talking about things that happened in the past, or may hypothetically happen, or both. Note that we can still talk about the past using the prefix <strong>gii-</strong> without resorting to preterite forms. 
                            <br/><i>Positive:</i> Meaning that something does occur, as opposed to negative forms, in which it doesn’t occur. 
                        </p>
                        <p><br/><strong>izhaa</strong></p>
                        <table className="full-border">
                            <tr>
                                <th>subject</th>
                                <th>verb</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>nindizhaa</td>
                                <td>I go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gidizhaa</td>
                                <td>You go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>izhaa</td>
                                <td>S/he goes (somewhere).</td>
                            </tr>
                            <tr>
                                <td>3’</td>
                                <td>izhaawan</td>
                                <td>The other goes (somewhere).</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>nindizhaamin</td>
                                <td>We (excl.) go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gidizhaamin</td>
                                <td>We (incl.) go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gidizhaam</td>
                                <td>You (pl.) go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>izhaawag</td>
                                <td>They (anim.) go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>izhaam</td>
                                <td>Someone goes (somwhere).</td>
                            </tr>
                        </table>

                        <p>
                            Note about relative roots: You may notice that we are careful to translate the verb 
                            <strong> izhaa</strong> as “s/he goes (somewhere)” instead of just “s/he goes.” This is because the verb has to be used with a destination. You can’t use it to mean “go” in a more general sense the way we sometimes do in English, such as “I want to go now” or “My car doesn’t go anymore.” This isn’t just a nuance of translation; it actually relates to a very important and subtle aspect of Ojibwe grammar that isn’t often explained very well to beginners. The verb 
                            <strong> izhaa</strong> contains something called a “relative root.” The root in this case is 
                            <strong> izh-</strong>, although in many words it appears instead as 
                            <strong> in-</strong>. (You may recall that there is a fair bit of alternation between 
                            <strong> n</strong> and 
                            <strong> zh</strong> in Ojibwe verbs). A relative root is a root that <i>relates</i> to another word or bit of information, typically within the same sentence but it may also be in a previous sentence. So in this dialog, we do sometimes have the verb 
                            <strong> izhaa</strong> appear on its own without a destination in the same sentence, such as  <strong>Waabang dash nindizhaamin</strong>, “But we are going tomorrow.” However, it is still clear here from context that there is a destination, and it is  <strong>niimi’iding</strong> “the powwow.” 
                        </p>

                        <p>
                            It’s hard to describe the meaning of <strong>izh / in</strong> concisely. It may mean “to such a place” or “in such a way.” Some of the other relative roots have more concise meanings. We will be explaining more of them as we go along, and you have already seen a few. For example, the relative root <strong>onji-</strong> means “from such a place.” So in lesson 12 we had <strong>Gakaabikaang nindoonjibaa</strong> “I’m from Minneapolis.” This contains <strong>onji-</strong> inside of it, and implies that there is a place to be from, in this case Minneapolis. Here again, it’s called a relative root because the verb that contains it <i>relates</i> to another word - in this case, the place that the speaker is from. 
                        </p>
                    
                        <p>
                            Why are we telling you all this? Because we want you to understand why we translated <strong>izhaa</strong> as “s/he goes somewhere” instead of just “s/he goes.” You will see similar things in many verb translations whenever the relative roots come up. We will be teaching more about this in subsequent lessons. Now on to the other verb charts.
                        </p>

                        <p>
                            <strong><br/>dagoshin</strong>
                        </p>

                        <table className="full-border">
                            <tr>
                                <th>subject</th>
                                <th>verb</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>nindagoshin</td>
                                <td>I arrive.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gidagoshin</td>
                                <td>You arrive.</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>dagoshin</td>
                                <td>S/he arrives.</td>
                            </tr>
                            <tr>
                                <td>3’</td>
                                <td>dagoshinoon</td>
                                <td>The other arrives.</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>nindagoshinimin</td>
                                <td>We (excl.) arrive.</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gidagoshinimin</td>
                                <td>We (incl.) arrive.</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gidagoshinim</td>
                                <td>You (pl.) arrive.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>dagoshinoog</td>
                                <td>They (anim.) arrive.</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>dagoshinim</td>
                                <td>Someone arrives.</td>
                            </tr>
                        </table>

                        <p>
                            <strong><br/>anwebi</strong>
                        </p>

                        <table className="full-border">
                            <tr>
                                <th>subject</th>
                                <th>verb</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>nindanweb</td>
                                <td>I sit resting.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gidanweb</td>
                                <td>You sit resting.</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>anwebi</td>
                                <td>S/he sits resting.</td>
                            </tr>
                            <tr>
                                <td>3’</td>
                                <td>anwebiwan</td>
                                <td>The other sits resting.</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>nindanwebimin</td>
                                <td>We (excl.) sit resting.</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gidanwebimin</td>
                                <td>We (incl.) sit resting.</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gidanwebim</td>
                                <td>You (pl.) sit resting.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>anwebiwag</td>
                                <td>They (anim.) sit resting.</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>anwebim</td>
                                <td>Someone sits resting.</td>
                            </tr>
                        </table>

                        <p>
                            Note: As mentioned earlier, VAI verbs that end in <strong>-i</strong> or <strong>-o</strong> have the final short vowel deleted in their 1 and 2 forms, which is why we have <strong>nindanweb</strong> instead of <strong>*nindanwebi</strong>. 
                            <br/>Again, the * marks indicates a form that is <i>wrong</i>, i.e. never occurs in the language. 
                        </p>

                        <h2 id="declension-of-nad">Declension of NAD - Noun animate dependent</h2>

                        <p>
                            Certain nouns in the dictionary, especially those pertaining to a person’s relatives, are marked as “Noun Animate Dependent” (NAD). These are nouns that always occur in a possessive form, meaning that we are referring to <i>someone’s relative</i>. Let’s look at an example. This will be a full chart, but instead of a verb chart, it’s a noun chart. Don’t worry, there aren’t a lot of noun charts in Ojibwe or in this course - there’s not nearly as much grammar for nouns as there is for verbs. And the prefixes and suffixes are very similar to those for verbs, which you’ve already seen. But in this case, we have a different form for each kind of person as the possessor. 
                        </p>

                        <table className="full-border">
                            <tr>
                                <th>possessor</th>
                                <th>noun</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>ninaabem</td>
                                <td>My husband.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>ginaabem</td>
                                <td>Your husband.</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>onaabeman</td>
                                <td>H/ husband.</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>ninaabeminaan</td>
                                <td>Our (excl.) husband.</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>ginaabeminaan</td>
                                <td>Our (incl.) husband.</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>ginaabemiwaa</td>
                                <td>Your (pl.) husband.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>onaabemiwaan</td>
                                <td>Their husband.</td>
                            </tr>
                        </table>

                        <p>
                            Note: We have the plural forms listed for completeness, but realistically since most marriages are between only two people, you wouldn’t commonly see a form like “Our husband.” But it could come up, perhaps in a poly relationship, or perhaps when two women are discussing a man that they had both been married to at different times. Another more common situation is described below. 
                        </p>

                        <p>
                            Analyzing this chart, you can see that there is a set of prefixes and suffixes for these possessed forms, and they are very similar to the prefixes and suffixes that are used for VAI verbs, with one exception. The first person plural forms end in <strong>-naan</strong>, which is different than the VAI ending <strong>-min</strong>, but you will also see <strong>-naan</strong> as a verb ending for first person plurals once we get into the VTA conjugations. A key insight from this chart is that <i>there is no simple word for “husband” without a possessor</i>. You simply can’t say “a husband.” That’s why this is called a dependent noun - it depends on having a possessor too. 
                        </p>

                        <p>
                            One surprising part of this chart is for third person possession - you might expect the form to be <strong>*onaabem</strong> but it is not - it is actually <strong>onaabeman</strong>. The ending <strong>-an</strong> here indicates an obviative form. This makes sense given the grammar of obviatives that we introduced in Lesson 8. If we want to say “her husband,” there are two people involved. First, the person who has the husband, the possessor. That person would be referred to by the standard third-person forms. Then, there is the husband himself. He is now the fourth person, the one referred to by obviative forms. So “her husband” - <strong>onaabeman</strong>, has to be a fourth-person form, taking the <strong>-an</strong> ending. This is a very reliable rule. In any possessive form involving an NAD, the third person form actually shows up in the obviative, since the possessor is already the third person and the person being possessed (who the word refers to) is the fourth person. There is also a plural third person form that is also obviative - <strong>onaabemiwaan</strong>, “their husband.” Here, the people who share a husband are third person plural, and the husband himself is still obviative. Now, one important point is that in the dialect of Ojibwe that we are teaching here (Southern Minnesota), there is no distinction between singular obviative and plural obviative. Therefore, <strong>onaabemiwaan</strong> can mean either “their husband” or “their husbands.” Although the first interpretation is theoretically possible, the second is more likely, so most Ojibwe speakers hearing <strong>onaabemiwaan</strong> would immediately assume the plural meaning “their husbands.”
                        </p>

                        <p>
                            Another interesting thing about obviatives – usually when a person plays the obviative role in a sentence, their name is also inflected with an obviative ending. So in the dialog we have: <strong>niikaan Larry, omisenyan Sarah’an</strong> – my friend Larry, his (older) sister Sarah... Here, “Sarah” is obviative, so the speaker attaches an obviative ending <strong>-an</strong> to it. 
                        </p>

                        <h2 className="inanimate-noun-possession">Inanimate noun possession</h2>

                        <p>
                            Fortunately, the endings for noun possession are pretty straightforward. They are basically the same for inanimate nouns as for animate nouns, at least in the singular. Also, it doesn’t matter much whether or not the word is a “dependent noun” that always needs a possessor. The prefixes and suffixes work pretty much the same way. Let’s look at some ways to indicate that a boat, <strong>jiimaan</strong> is possessed by someone.
                        </p>

                        <table className="full-border">
                            <tr>
                                <th>possessor</th>
                                <th>noun</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>nijiimaan</td>
                                <td>My boat.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gijiimaan</td>
                                <td>Your boat.</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>ojiimaan</td>
                                <td>H/ boat</td>
                            </tr>
                            <tr>
                                <td>3’</td>
                                <td>ojiimaanini</td>
                                <td>The other’s boat.</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>nijiimaaninaan</td>
                                <td>Our (excl.) boat.</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gijiimaaninaan</td>
                                <td>Our (incl.) boat.</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gijiimaaniwaa</td>
                                <td>Your (pl.) boat.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>ojiimaaniwaa</td>
                                <td>Their boat.</td>
                            </tr>
                        </table>

                        <p>
                            You can see that these are almost identical to the forms used for the animate dependent noun for husband. However, in this case, <strong>jiimaan</strong> is a simple <i>ni</i> (noun, inanimate) word, so it does have an isolated form without any prefixes or suffixes, meaning simply “a boat” or “the boat.” There are a couple of other differences. First of all, we’ve added the way to say “The other’s boat.” If you’ve introduced a character in your conversation who is a “fourth person” or “obviative” (3’) because you had already mentioned a different person first who is the third person, this is how you can talk about the boat belonging to the fourth person.
                        </p>

                        <p>
                            A couple of other small differences - the third person forms for these inanimate objects are not obviative. We don’t generally use obviative forms for inanimate objects. (Recall from lesson 9 that we do use VII obviative forms for verbs that affect a third person, but we still don’t generally use them for nouns). If I say “her husband” - we have a third person and a fourth person involved, so the husband is obviative. But if I say “her boat,” there is no fourth person, and no obviative forms required. So the ending for “H/ boat” is essentially nothing; we only have a prefix: <strong>ojiimaan</strong> instead of simply <strong>jiimaan</strong>. For “their boat,” we have a plural ending <strong>ojiimaaniwaa</strong>. Unlike the obviative form used in “their husband(s),” there is no -n at the end of this one. 
                        </p>

                        <p>
                            There are some slight complications to noun inflection that we haven’t gotten into yet. For instance, there is also a suffix that is added to many words, and it can change its form slightly in different contexts. For example: 
                        </p>

                        <p>
                            A duck   = <strong>zhiishiib</strong>
                            <br/>My duck = <strong>nizhiishiibim</strong>
                            <br/>Your duck = <strong>gizhiishiibim</strong>
                        </p>

                        <p>
                            In these examples, we have this <strong>-im</strong> suffix that also indicates possession. This generally doesn’t occur on dependent nouns, nor on words that end in <strong>-m</strong> or <strong>-n</strong> (which covers our examples above). A future lesson may delve a bit more into the different forms that this suffix can take and when it is and isn’t used. But it’s worth mentioning here, in case you come across a mysterious <strong>-im</strong> somewhere on a possessive, that this is what it is. 
                        </p>

                        <h2 id="nid-noun-inanimate-dependent">NID - Noun Inanimate Dependent</h2>

                        <p>
                            Inanimate nouns can also be dependent, never occurring without a possessor. The most prominent category for this is body parts. For example: 
                        </p>

                        <table className="full-border">
                            <tr>
                                <th>possessor</th>
                                <th>noun</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>ninde’</td>
                                <td>My heart.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gide’</td>
                                <td>Your heart.</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>ode’</td>
                                <td>H/ heart.</td>
                            </tr>
                            <tr>
                                <td>3’</td>
                                <td>ode’ini</td>
                                <td>The other’s heart.</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>ninde’inaan</td>
                                <td>Our (excl.) heart.</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gide’inaan</td>
                                <td>Our (incl.) heart.</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gide’iwaa</td>
                                <td>Your (pl.) heart.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>ode’iwaa</td>
                                <td>Their heart.</td>
                            </tr>
                        </table>

                        <p>
                            No obviative marking here - it is inanimate, even though it is still dependent. And since it’s dependent, there’s no <strong>-im</strong> suffix either. (Note: this isn’t a 100% perfect rule, but a reasonable generalization: <strong>-im</strong> is usually absent for dependent possessives). And of course, since it’s dependent, you can’t say “a heart” without a possessor - the word just doesn’t exist. Remember, for these words that end in a glottal stop (‘), it is a sound that you should pronounce clearly. <strong>Ninde’</strong> should sound like there’s a little catch in your throat at the end. 
                        </p>

                        <p>
                            We snuck in one more possessive form in the dialog - <strong>nindoodaabaaning</strong>. “In my car.” Here we have “my car” - <strong>nindoodaabaan</strong>. We started with the basic word <strong>odaabaan</strong>. When we add the first person prefix <strong>nind</strong>, we have that rule of lengthening an initial <strong>o</strong> so the <strong>o</strong> changes to <strong>oo</strong>. You’ve seen this happen with VAI verbs; it also happens with noun inflection. Then we’ve added the locative ending <strong>-ing</strong> to change from “my car” to “in my car.” One little complication is that the word <strong>odaabaan</strong> is inanimate in some dialects and animate in others. This doesn’t really matter, as the noun inflection for animate and inanimate nouns is almost exactly the same - my car is <strong>nindoodaabaan</strong> either way. The difference would come when you want to say “h/ car.” If it’s inanimate, it would simply be <strong>odoodaabaan</strong>. This reflects the addition of the prefix <strong>-o</strong>, then a <strong>-d-</strong> to connect it to the following <strong>-o-</strong> since we don’t like having two vowels in a row without a consonant between them, and then the rest of the word. However, if your dialect treats car as animate, then “h/ car” would be <strong>odoodaabaanan</strong> – all the same parts plus the obviative ending at the end. Contrast this with the simpler form <strong>odaabaanan</strong> – this is not a possessive, but rather just the obviative form for a car, which can be either singular or plural in our dialect, which doesn’t distinguish plurality in obviatives. An example sentence with this simpler form is: 
                            <br/><strong>Ogii-noondawaan iniw odaabaanan bimibizonid</strong> 's/he heard car(s) going by.'
                        </p>

                        <h2 id="plural-possessives">Plural possessives</h2>

                        <p>
                            When the possessed thing is plural, as in “my boats,” then it gets a plural ending added. Generally it is the usual plural ending for that thing, i.e. boat = <strong>jiimaan</strong>, boats = <strong>jiimaanan</strong>, but there are some complications and exceptions, so we are not going to teach all of the intricacies in this lesson – we will save it for a future one. But here is an example for <strong>jiimaan</strong>. 
                        </p>

                        <table className="full-border">
                            <tr>
                                <th>possessor</th>
                                <th>noun</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>nijiimaanan</td>
                                <td>My boats.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gijiimaanan</td>
                                <td>Your boats.</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>ojiimaanini</td>
                                <td>H/ boats.</td>
                            </tr>
                            <tr>
                                <td>3’</td>
                                <td>ode’ini</td>
                                <td>The other’s boats.</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>nijiimaaninaanin</td>
                                <td>Our (excl.) boats.</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>nijiimaaninaanin</td>
                                <td>Our (incl.) boats.</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gijiimaaniwaan</td>
                                <td>Your (pl.) boats.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>ojiimaaniwaan</td>
                                <td>Their boats.</td>
                            </tr>
                        </table>

                        <p>
                            You can see that the sounds before the plural ending influence how it comes out – it is usually <strong>-an</strong>, but after <strong>-naan-</strong> it becomes <strong>-in-</strong>, and after <strong>-waa-</strong>, it becomes simply <strong>-n</strong>. If it makes you feel better, we will say that this becomes easier to remember as you learn more of the language, as there are other contexts in which similar endings are used. For example, in the endings for the VTI conjugations, i.e. <strong>giwaabandaanan</strong> – you (sg.) see them (inan.), and <strong>giwaabandaanaawaan</strong> – you (pl). see them (inan.). Here the part indicating that the object “them” (inan.) is plural rather than “it” (singular) shows up as <strong>-an</strong> in the first form, and just <strong>-n</strong> in the second – very parallel to the case with these possessive noun forms. 
                        </p>

                        <p>
                            To give you an example with an animate noun, we’ll do the whole chart for “duck” <strong>zhiishiib</strong>, and in this case, we’ll have the <strong>-im-</strong> suffix in there too, and we’ll do it in the plural, not singular. 
                        </p>

                        <table className="full-border">
                            <tr>
                                <th>possessor</th>
                                <th>noun</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>nizhiishiibimag</td>
                                <td>My ducks.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gizhiishiibimag</td>
                                <td>Your ducks.</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>ozhiishiibiman</td>
                                <td>H/ ducks.</td>
                            </tr>
                            <tr>
                                <td>3’</td>
                                <td>ozhiishiibimini</td>
                                <td>The other’s ducks.</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>nizhiishiibiminaanig</td>
                                <td>Our (excl.) ducks.</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gizhiishiibiminaanig</td>
                                <td>Our (incl.) ducks.</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gizhiishiibimiwaag</td>
                                <td>Your (pl.) ducks.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>ozhiishiibimiwaan</td>
                                <td>Their ducks.</td>
                            </tr>
                        </table>

                        <p>
                            You may be wondering about the form <strong>ozhiishiibiman</strong> - “h/ ducks.” Why doesn’t it end in <strong>-g</strong> like the other forms? The answer is that we have a 4<sup>th</sup> person issue here – the person owning the ducks is the 3<sup>rd</sup> person, but a duck is also animate, so the duck is actually the 4<sup>th</sup> person, so it is in an obviative form. Most obviative forms end in <strong>-n</strong>. Note that this form could also mean the singular “h/ duck” – since this dialect of Ojibwe doesn’t distinguish between singular and plural in the obviative. If the possessor is plural, then we get the form <strong>ozhiishiibimiwaan</strong> – their ducks, another obviative form. One more strange form in here is <strong>ozhiishiibimini</strong> – the other’s ducks. This one actually touches on a rather esoteric concept in Ojibwe grammar sometimes referred to as 5<sup>th</sup> person – we have the possessor as 3<sup>rd</sup> person, then we have “the other” – another person referred to in the conversation, perhaps the possessor’s relative, and that person is the 4<sup>th</sup> person, but then the duck is also animate, so it becomes basically a 5<sup>th</sup> person. We will talk a bit more about this in lesson 23, but here you have already seen an example of it. Many forms involving a 5<sup>th</sup> person use the ending <strong>-ni</strong> or <strong>-ini</strong>, as in this case.
                        </p>

                        <h2 id="number-verbs">Number verbs</h2>

                        <p>
                            As you learn Ojibwe, you will eventually learn all the basic numbers. OK, since you insist, we will list them. 
                            <br/><strong>1 - bezhig</strong>
                            <br/><strong>2 - niizh</strong>
                            <br/><strong>3 - niswi</strong>
                            <br/><strong>4 - niiwin</strong>
                            <br/><strong>5 - naanan</strong>
                            <br/><strong>6 – (n)ingodwaaswi</strong>
                            <br/><strong>7 - niizhwaaswi</strong>
                            <br/><strong>8 – (n)ishwaaswi</strong>
                            <br/><strong>9 - zhaangaswi</strong>
                        </p>

                        <p>
                            Note – in many places in the language, some words start with <strong>ni-</strong> for some speakers, and just <strong>-i</strong> for other speakers, so we have written <strong>(n)i</strong> for words affected by that variation. 
                        </p>

                        <p>
                            These forms are not the whole story with numbers. These words contain roots that are used in other words. Many verbs that have something to do with numbers take the number roots and combine them with other roots. For example, there is a whole word in this dialog that means “We are going in two cars”  <strong>- Niniizhoodaabaanemin</strong>. Let’s break this down. It’s a VAI, 1st person plural (exclusive), so it takes <strong>ni…min</strong> as prefix and suffix for the inflection. Stripping that off, we have <strong>niizhodaabaane</strong> - S/he goes in two cars (it would imply that someone has two cars and uses them both regularly, not that someone has been gruesomely cut in two, haha). This is simply a combination of the root for 2, <strong>niizh</strong>, and the noun for car, <strong>odaabaan</strong>, with an <strong>-e</strong> stuck on the end, as <strong>-e</strong> is a common ending of VAI verbs. 
                        </p>

                        <p>
                            The other example in the dialog is <strong>niniizhwaachimin</strong> - we are seven (in total, not age). Again we have <strong>ni…min</strong> on the ends as verbal inflection, and then the verb <strong>niizhwaachi</strong>. <strong>Niizhwaa</strong> is the root for 7. This is another one that doesn’t make sense in the singular, except maybe if you have multiple personality disorder. So you will find it in the dictionary as <strong>niizhwaachiwag</strong>  - they (anim) are seven. But the <strong>-wag</strong> part is just a standard 3rd person plural VAI ending. If it’s we instead of they, then this part will be <strong>-min</strong> instead. 
                        </p>

                        <p>
                            One thing to watch out for is that in these “number verbs” (we coined that term, you won’t find it in a grammar book), the root for one is usually not <strong>bezhig</strong>, but rather <strong>(n)ingo-</strong>. So for example, here is a list of words meaning “one year, two years, three years…” These use the root <strong>biboon</strong> which also means “winter.” The Ojibwe count how many years have passed specifically by how many winters have passed. Interestingly, in Russian they count by summers. 
                            <br/><strong>ningo-biboon</strong> - one year
                            <br/><strong>niizho-biboon</strong> - two years
                            <br/><strong>niso-biboon</strong> - three years
                            <br/><strong>niiyo-biboon</strong> - four years
                            <br/><strong>naano-biboon</strong> - five years
                            <br/><strong>ningodwaaso-biboon</strong> - six years
                            <br/><strong>niizhwaaso-biboon</strong> - seven years
                            <br/><strong>nishwaaso-biboon</strong> - eight years
                            <br/><strong>zhaangaso-biboon</strong> - nine years
                            <br/><strong>midaaso-biboon</strong> - ten years
                        </p>
                        
                        <h2>Additional notes</h2>
                        
                        <p>
                            We snuck in a couple of other forms in this lesson that haven’t been fully explained yet. 
                        </p>

                        <p>
                            <strong>Ge-dagoshineg</strong>. “You (pl) will arrive.” Since this was part of a question “When will you arrive,” it calls for a changed conjunct form. We have here the prefix <strong>ga-</strong> for future tense. Since this comes first in the word, this prefix takes the initial change instead of the verb stem. So <strong>ga-</strong> becomes <strong>ge-</strong>. And although the changed conjunct form of <strong>dagoshin</strong> (s/he arrives) would ordinarily be <strong>degoshin</strong>, in this case the initial change was already applied to the prefix so it remains <strong>dagoshin</strong>. Then we have the ending <strong>-eg</strong>. We haven’t studied this yet; it is the conjunct ending for second person plural VAI. We’ll cover all those endings in a future lesson. 
                        </p>

                        <p>
                            <strong>Giga-waabamininim</strong> - This has the other future tense prefix inserted into it, <strong>ga-</strong>. Without that, it would be <strong>giwaabamininim</strong>. Since it starts with <strong>gi-</strong>, you can be pretty sure there’s a second person involved. In fact, this form is an Independent Neutral Positive VTA 1 → 2p form, meaning “I see you (pl).” We will be covering VTA forms soon. Once you learn those you are “over the hump” for acquiring Ojibwe. 
                        </p>

                        <p>
                            <strong>Wanenim</strong> - A VTA verb meaning “forget h/.” We have it in two inflections in the dialog, <strong>niwanenimaasiin</strong> - I am not forgetting h/, and <strong>giwanenindiz</strong> - you are forgetting yourself. 
                        </p>

                        <p>
                            <strong>Giineta</strong> – This can be thought of as <strong>giin eta</strong> – you only, you alone. However, it is customary to write it as one word. Similarly, <strong>niin eta</strong> – only me, would usually be written as <strong>niineta</strong>. 
                        </p>

                        <p>
                             <strong>Niikaan</strong> - You may wonder why this word for “My friend” has <strong>nii-</strong> in the beginning instead of <strong>ni-</strong> like most NAD words. The answer is that the stem of this noun is actually <strong>-iikaan</strong>, and it takes the prefix <strong>ni-</strong> here. We don’t accumulate three <strong>i</strong>’s in Ojibwe, so it shortens slightly, i.e. <strong>ni + iikan = niikaan</strong>
                        </p>

                        {<PageButtons prev={pagination.prev} next={pagination.next} />}
                    </div>
                </div>
            </main>
        </>
    );

}

export default lesson13;