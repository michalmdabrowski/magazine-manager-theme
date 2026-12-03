import Block from '../model/Block';
import ArticlesList from './ArticlesList';
import Newsletter from './Newsletter';
import Events from '../blocks/Events/Events';
import PageTitleWithContent from './PageTitleWithContent';
import ImageWithTextList from '@/blocks/ImageWithTextList';
import TitleWithSwitchContent from '@/blocks/TitleWithSwitchContent';
import ReviewSlide from '@/blocks/ReviewSlide';
import ImageList from '@/blocks/ImageList';
import Header from '@/blocks/Header';
import TextEditor from '@/blocks/TextEditor';
import Image from '@/blocks/Image';
import QuotedText from '@/blocks/QuotedText';
import ImageGallery from '@/blocks/ImageGallery';
import EventsListSection from './EventsListSection/EventsListSection';
import MarginBlock from '@/blocks/MarginBlock';
import LoginForm from '@/blocks/LoginForm';
import BannerEvents from '@/blocks/BannerEvents';
import RegisterForm from '@/blocks/RegisterForm';
import ArticlesListPagination from '@/blocks/ArticlesListPagination';
import ArticlesListPaginationAndSwitch from '@/blocks/ArticlesListPaginationAndSwitch';
import Slider from './Slider/Slider';
import TitleWithTextImageAndButton from '@/blocks/TitleWithTextImageAndButton';
import TitleWithVideo from '@/blocks/TitleWithVideo';
import PictureWithNameTitleAndDescription from '@/blocks/PictureWithNameTitleAndDescription/PictureWithNameTitleAndDescription';
import PricingCards from '@/blocks/PricingCards';
import ScheduleTable from '@/blocks/ScheduleTable';
import ImagesWithTitles from '@/blocks/ImagesWithTitles';
import BuyTicketForm from '@/blocks/BuyTicketForm';
import LocationWithMap from '@/blocks/LocationWithMap';
import EventContact from '@/blocks/EventContact';
import PhotoGallery from '@/blocks/PhotoGallery';
import EventsFiltering from './EventsFiltering';
import HorizontalAdvert from '@/blocks/HorizontalAdvert';
import ContentsTable from '@/blocks/ContentsTable';
import NewestMagazine from './Magazines/NewestMagazine';
import MagazinesList from './Magazines/MagazinesList';
import AuthorText from './AuthorText';
import TextAndImage from './TextAndImage';
import ArticleTable from '@/blocks/ArticleTable';
import VideoForSubscribers from '@/blocks/VideoForSubscribers';
import ArticleVideo from '@/blocks/ArticleVideo';
import Code from '@/blocks/Code';
import TitleWithTextEvent from '@/blocks/TitleWithTextEvent';
import PictureWithNameTitleAndDescriptionFrame from '@/blocks/PictureWithNameTitleAndDescriptionFrame/PictureWithNameTitleAndDescriptionFrame';
import ScheduleTableExpand from '@/blocks/ScheduleTableExpand';

const getBlocks = (blocks: Block[]) => {
	return blocks.map((block, index) => {
		switch (block.component) {
			case 'articles_list':
				return (
					<ArticlesList
						key={index}
						content={block.content}
					/>
				);
			case 'newest_articles_list':
				return (
					<ArticlesList
						key={index}
						content={block.content}
					/>
				);
			case 'events':
				return (
					<Events
						key={index}
						content={block.content}
					/>
				);
			case 'newsletter':
				return (
					<Newsletter
						key={index}
						content={block.content}
					/>
				);
			case 'article_newsletter':
				return (
					<Newsletter
						key={index}
						content={block.content}
						isArticle={true}
					/>
				);
			case 'title_with_text':
				return (
					<PageTitleWithContent
						key={index}
						content={block.content}
					/>
				);
			case 'title_with_text_event':
				return (
					<TitleWithTextEvent
						key={index}
						content={block.content}
					/>
				);
			case 'image_with_text_list':
				return (
					<ImageWithTextList
						key={index}
						content={block.content}
					/>
				);
			case 'title_with_switch_content':
				return (
					<TitleWithSwitchContent
						key={index}
						content={block.content}
					/>
				);
			case 'review_slide':
				return (
					<ReviewSlide
						key={index}
						content={block.content}
					/>
				);
			case 'image_list':
				return (
					<ImageList
						key={index}
						content={block.content}
					/>
				);
			case 'events_section':
				return (
					<EventsListSection
						key={index}
						content={block.content}
					/>
				);
			case 'header':
				return (
					<Header
						key={index}
						content={block.content}
					/>
				);
			case 'text_editor':
				return (
					<TextEditor
						key={index}
						content={block.content}
					/>
				);
			case 'image':
				return (
					<Image
						key={index}
						content={block.content}
					/>
				);
			case 'quoted_text':
				return (
					<QuotedText
						key={index}
						content={block.content}
					/>
				);
			case 'image_gallery':
				return (
					<ImageGallery
						key={index}
						content={block.content}
					/>
				);
			case 'margin_block':
				return (
					<MarginBlock
						key={index}
						content={block.content}
					/>
				);
			case 'banner':
				return (
					<BannerEvents
						key={index}
						content={block.content}
					/>
				);
			case 'login_form':
				return (
					<LoginForm
						key={index}
						content={block.content}
					/>
				);
			case 'register_form':
				return (
					<RegisterForm
						key={index}
						content={block.content}
					/>
				);
			case 'articles_list_pagination':
				return (
					<ArticlesListPagination
						key={index}
						content={block.content}
					/>
				);
			case 'articles_list_pagination_and_switch':
				return (
					<ArticlesListPaginationAndSwitch
						key={index}
						content={block.content}
					/>
				);
			case 'home_page_slider':
				return (
					<Slider
						key={index}
						content={block.content}
					/>
				);
			case 'title_with_text_image_and_button':
				return (
					<TitleWithTextImageAndButton
						key={index}
						content={block.content}
					/>
				);
			case 'title_with_video':
				return (
					<TitleWithVideo
						key={index}
						content={block.content}
					/>
				);
			case 'picture_with_name_title_and_description':
				return (
					<PictureWithNameTitleAndDescription
						key={index}
						content={block.content}
					/>
				);
			case 'picture_with_name_title_and_description_frame':
				return (
					<PictureWithNameTitleAndDescriptionFrame
						key={index}
						content={block.content}
					/>
				);
			case 'products_list':
				return (
					<PricingCards
						key={index}
						content={block.content}
					/>
				);
			case 'schedule_table':
				return (
					<ScheduleTable
						key={index}
						content={block.content}
					/>
				);
			case 'schedule_table_expand':
				return (
					<ScheduleTableExpand
						key={index}
						content={block.content}
					/>
				);
			case 'images_with_titles':
				return (
					<ImagesWithTitles
						key={index}
						content={block.content}
					/>
				);
			case 'buy_ticket_form':
				return (
					<BuyTicketForm
						key={index}
						content={block.content}
					/>
				);
			case 'location_with_map':
				return (
					<LocationWithMap
						key={index}
						content={block.content}
					/>
				);
			case 'event_contact':
				return (
					<EventContact
						key={index}
						content={block.content}
					/>
				);
			case 'horizontal_advert':
				return (
					<HorizontalAdvert
						key={index}
						content={block.content}
					/>
				);
			case 'photo_gallery':
				return (
					<PhotoGallery
						key={index}
						content={block.content}
					/>
				);
			case 'all_events_archival':
				return (
					<EventsFiltering
						key={index}
						content={block.content}
					/>
				);
			case 'contents_table':
				return (
					<ContentsTable
						key={index}
						content={block.content}
					/>
				);
			case 'newest_magazine':
				return (
					<NewestMagazine
						key={index}
						content={block.content}
					/>
				);
			case 'all_magazines':
				return (
					<MagazinesList
						key={index}
						content={block.content}
					/>
				);
			case 'author_text':
				return (
					<AuthorText
						key={index}
						content={block.content}
					/>
				);
			case 'text_and_image':
				return (
					<TextAndImage
						key={index}
						content={block.content}
					/>
				);
			case 'table':
				return (
					<ArticleTable
						key={index}
						content={block.content}
					/>
				);
			case 'video_for_subscribers':
				return (
					<VideoForSubscribers
						key={index}
						content={block.content}
					/>
				);
			case 'article_video':
				return (
					<ArticleVideo
						key={index}
						content={block.content}
					/>
				);
			case 'code':
				return (
					<Code
						key={index}
						content={block.content}
					/>
				);
			default:
				return;
		}
	});
};

export default getBlocks;
