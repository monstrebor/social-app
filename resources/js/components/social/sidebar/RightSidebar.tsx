import SuggestedPeople from './SuggestedPeople';
import TrendingTopics from './TrendingTopics';
import FooterLinks from './FooterLinks';

export default function RightSidebar() {
    return (
        <aside className="hidden xl:block">
            <div className="sticky top-24 space-y-5">
                <SuggestedPeople />
                <TrendingTopics />
                <FooterLinks />
            </div>
        </aside>
    );
}