import { TopBar,Navbar } from '@/components/Header'
import { MainPage } from '@/main_page/MainPage';
export default function Home() {

  return (
    <div className="">
      <TopBar title={"Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!"} button_title={"ShopNow"} />
      <Navbar/>
      <hr className="mt-2"/>
      <MainPage/>
    </div>
  );
}
