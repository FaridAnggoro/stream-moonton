// import Link
import {Link} from '@inertiajs/react';

// import subscription detail
import SubscriptionDetail from '@/Layouts/Authenticated/SubscriptionDetail';

// import Menu Item
import MenuItem from '@/Layouts/Authenticated/MenuItem';

// import Menu List
import {UserMenu, UserOthers} from '@/Layouts/Authenticated/MenuList';

export default function Sidebar({auth}) {

    return(
        <>
            {/* START: Sidebar */}
                <aside className="fixed z-50 w-[300px] h-full">

                    <div className="flex flex-col p-[30px] pr-0 border-r border-gray-[#F1F1F1] overflow-y-auto h-full">
                        <a href="/">
                            <img src="/images/moonton.svg" alt=""/>
                        </a>
                        <div className="links flex flex-col mt-[60px] h-full gap-[50px]">

                            {/* Start Menu */}
                            <div>
                                <div className="text-gray-1 text-sm mb-4">Menu</div>
                                
                                {/* UserMenu */}
                                {UserMenu.map((menu, index) => (
                                    <MenuItem 
                                        key={`${index}-${menu.text}`}
                                        link={menu.link}
                                        icon={menu.icon}
                                        text={menu.text}
                                        isActive={
                                            menu.link && route().current(menu.link)
                                        }
                                    />
                                ))}

                            </div>
                            {/* End Menu */}

                            {/* Start Others */}
                            <div>
                                <div className="text-gray-1 side-link mb-4">Others</div>
                                {/* UserMenu */}
                                {UserOthers.map((menu, index) => (
                                    <MenuItem 
                                        key={`${index}-${menu.text}`}
                                        link={menu.link}
                                        icon={menu.icon}
                                        text={menu.text}
                                        isActive={
                                            menu.link && route().current(menu.link)
                                        }
                                        method={menu.method}
                                    />
                                ))}
                            </div>
                            {/* End Others */}

                            {/* Start Subscription details */}

                            {auth.activePlan && (
                                <SubscriptionDetail
                                    name={auth.activePlan.name}
                                    isPremium={auth.activePlan.name === 'Premium'}
                                    remainingActiveDays={auth.activePlan.remainingActiveDays}
                                    activeDays={auth.activePlan.activeDays}
                                />
                                
                            )}

                            {/* End Subscription details */}

                        </div>
                    </div>
                </aside>
            {/* END: Sidebar */}
        </>
    )
}