import classes from './Access.module.css';
import { FiKey, FiShield, FiPackage, FiMail } from 'react-icons/fi';
import { LEDGENT_ACCESS_MAILTO, LEDGENT_CONTACT_EMAIL } from './constants';

const points = [
    {
        icon: <FiKey />,
        title: 'Source on request',
        text: "The repository is private. Email us and we'll give you access to the full code, so you can read every line before you deploy it.",
    },
    {
        icon: <FiShield />,
        title: 'Your AWS, your data',
        text: 'Every transaction lives in your DynamoDB table. Nothing routes through a Ledgent server because there is no Ledgent server.',
    },
    {
        icon: <FiPackage />,
        title: 'Everything to run it',
        text: 'Access includes the Terraform configuration, Python source, prompts and tests. You deploy it; we never see your data.',
    },
];

const Access = () => {
    return (
        <section className={classes.section} id="access">
            <div className={classes.container}>
                <div className={classes.header}>
                    <h2>Self-hosted. Private. Yours.</h2>
                    <p>
                        Ledgent isn't a service you sign up for. It's code you run, in your
                        own AWS account, in front of your own Telegram bot.
                    </p>
                </div>

                <div className={classes.grid}>
                    {points.map((p) => (
                        <div key={p.title} className={classes.card}>
                            <div className={classes.icon}>{p.icon}</div>
                            <h3>{p.title}</h3>
                            <p>{p.text}</p>
                        </div>
                    ))}
                </div>

                <div className={classes.cta}>
                    <a href={LEDGENT_ACCESS_MAILTO} className={classes.btn}>
                        <FiMail /> Request access
                    </a>
                    <p className={classes.ctaNote}>
                        Or write to <a href={LEDGENT_ACCESS_MAILTO}>{LEDGENT_CONTACT_EMAIL}</a>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Access;
