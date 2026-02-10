const letters = {
    1: {
        title: "Open it when you feel like crying",
        content: `
            <p>If you’re reading this with heavy eyes, pause for a second.</p>
            <p>You don’t need to be strong right now.</p>
            <p>Crying doesn’t mean you’re weak. It means you cared enough for something to hurt. And that’s rare.</p>
            <p>If I were there, I wouldn’t tell you to stop. I’d just sit quietly and let the moment pass with you.</p>
            <p>Whatever made you feel this way, it doesn’t get to decide your worth.</p>
            <p>You’re allowed to feel. You’re allowed to rest.</p>
            <p>And even if today feels unbearable, it will not always feel like this.</p>
            <p>Breathe. Slowly.</p>
            <p>You’re not alone. Not now. Not ever.</p>
        `
    },
    2: {
        title: "Open it when you feel insecure",
        content: `
            <p>I wish you could see yourself the way the world does when you walk into a room.</p>
            <p>The things you overthink about? Most people never notice them.</p>
            <p>The flaws you magnify? They fade next to your presence.</p>
            <p>You don’t need to be perfect to be loved.</p>
            <p>You don’t need to change to be enough.</p>
            <p>If today your mind is being unkind to you, trust this instead:</p>
            <p>You are more than what you fear you are lacking.</p>
            <p>And you are already enough. Completely.</p>
        `
    },
    3: {
        title: "Open it when you are sad",
        content: `
            <p>Some days don’t come with reasons. They just feel heavy for no clear explanation.</p>
            <p>On those days, don’t force yourself to be okay.</p>
            <p>Sadness isn’t failure. It’s just a pause.</p>
            <p>Let yourself move slowly today.</p>
            <p>Drink water. Sit near a window. Let time do its quiet work.</p>
            <p>This feeling will pass. They always do.</p>
            <p>And when it does, you’ll still be you. Still kind. Still strong. Still here.</p>
        `
    },
    4: {
        title: "Open it when you need a shoulder",
        content: `
            <p>You don’t have to carry everything on your own.</p>
            <p>It’s okay to lean.</p>
            <p>It’s okay to say “I’m tired.”</p>
            <p>It’s okay to need someone.</p>
            <p>If I were there, I wouldn’t try to fix anything.</p>
            <p>I’d just stay. That’s it. That’s enough.</p>
            <p>Rest for a moment.</p>
            <p>You deserve support as much as you give it.</p>
        `
    },
    5: {
        title: "Open it when you are hungry",
        content: `
            <p>This is your sign to eat something properly.</p>
            <p>Not snacks. Not excuses. Real food.</p>
            <p>You can’t run on empty and still expect yourself to shine.</p>
            <p>Take care of your body. It’s been working hard for you.</p>
            <p>Eat slowly. Enjoy it.</p>
            <p>And yes, drink water too. You know you forget.</p>
        `
    },
    6: {
        title: "Open it when you are angry",
        content: `
            <p>Anger usually means something mattered more than you expected.</p>
            <p>Before reacting, pause.</p>
            <p>Not forever. Just long enough to breathe.</p>
            <p>You don’t need to say everything right now.</p>
            <p>Silence can be stronger than words spoken in heat.</p>
            <p>This feeling will settle.</p>
            <p>And when it does, you’ll be glad you chose calm over regret.</p>
        `
    },
    7: {
        title: "Open it when you feel guilty",
        content: `
            <p>Guilt means you have a conscience. That already says something good about you.</p>
            <p>But don’t punish yourself endlessly.</p>
            <p>Learn. Apologize if needed. Grow.</p>
            <p>You are allowed to make mistakes.</p>
            <p>They don’t erase the good in you.</p>
            <p>Forgive yourself.</p>
            <p>You deserve the same kindness you give others.</p>
        `
    }
};

function openLetter(id) {
    const letter = letters[id];
    const modal = document.getElementById('letter-modal');
    const content = document.getElementById('letter-content');

    content.innerHTML = `
        <h2 style="margin-bottom: 25px; color: var(--deep-red); font-size: 1.8rem;">${letter.title}</h2>
        <div style="font-size: 1.1rem; color: #444;">${letter.content}</div>
    `;

    modal.style.display = 'flex';
}

function closeLetter() {
    document.getElementById('letter-modal').style.display = 'none';
}
