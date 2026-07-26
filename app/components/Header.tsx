import type { HeaderQuery, CartApiQueryFragment } from "storefrontapi.generated";
import { Await, href, NavLink, useAsyncValue } from "react-router";
import { Suspense } from "react";
import { type CartViewPayload, useAnalytics, useOptimisticCart, } from '@shopify/hydrogen';
import { Aside, useAside } from "~/components/Aside";
import { Menu, Search, User, ShoppingBag } from "lucide-react";
    
interface HeaderProps { 
    header: HeaderQuery;
    cart: Promise<CartApiQueryFragment | null>;
    isLoggedIn: Promise<boolean> ;
    publicStoreDomain: string; 
} 
 
export function Header({header, isLoggedIn, cart, publicStoreDomain}: HeaderProps) {
    const { shop, menu } = header;
    const { open } = useAside(); 

    return (
        <header className="sticky top-0 bg-white/40 backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.08) z-5 border-b border-gray-100">
            <div className="container m-auto px-2 ">
                <div className="flex justify-between items-center py-4">
                    <div className="justify-self-start flex items-center gap-3">

                        <button className="md:hidden" aria-label="open menu ddcat app/components/Aside.tsx"   onClick={() => open('mobile')}>
                            <Menu size={24} strokeWidth={1.5} />
                        </button>

                        <NavLink to='/' prefetch="intent" end className='hidden md:block'>
                            <img 
                                src='/fashion.png'
                                alt={shop.name}
                                className='h-10 w-auto'
                            />
                        </NavLink>
                    </div>
                    <div className="justify-self-center justify-between w-3/4">
                        <NavLink to='/' prefetch="intent" end className='flex justify-center md:hidden'>
                        <img 
                                src='/fashion.png'
                                alt={shop.name}
                                className='h-10 w-auto'
                            />
                        </NavLink>

                        <nav className="hidden md:flex items-center justify-center gap-8" role="navigation">
                            {(menu?.items ?? FALLBACK_MENU).map((item) => {
                                if(!item.url) return null;
                                const url = 
                                item.url.includes('myshopify.com') || 
                                item.url.includes(publicStoreDomain) ||
                                item.url.includes(header.shop.primaryDomain.url)
                                ? new URL(item.url).pathname
                                : item.url;

                                return (
                                    <NavLink
                                        key={item.id}
                                        to={url}
                                        prefetch="intent"
                                        end
                                        className="text-sm uppercase tracking-wide text-gray-700 hover:text-black transition-colors"
                                    >
                                        {item.title}
                                    </NavLink>
                                )
                            })}
                        </nav>
                    </div>
                    <div className="justify-self-end flex items-right gap-5">
                        <button className="hidden md:block" aria-label="Search" onClick={() => open('search')}>
                            <Search size={20} strokeWidth={1.5} />
                        </button>
                        <NavLink to="/account" prefetch="intent" className="hidden md:block">
                            <User size={20} strokeWidth={1.5}/>
                        </NavLink>
                        <CartToggle cart={cart} />
                    </div>
                </div>
            </div>
        </header> 
    )
}


const FALLBACK_MENU = [
    {id: '1', title:'Home', url:'/'},
    {id: '2', title:'About', url:'/pages/about'},
    {id: '3', title:'Contact', url:'/pages/contact'},
    {id: '4', title:'Shop', url:'/collections/all'},
]

function CartBadge({count}: {count: number}) {
    const {open} = useAside();
    const { publish, shop, cart, prevCart } = useAnalytics();

    return (
        <a 
        href="/cart"
        className="relative"
        onClick={(e) => {
            e.preventDefault();
            open('cart');
            publish('cart_viewed', {
                cart,
                prevCart,
                shop,
                url: window.location.href || '',
            } as CartViewPayload);
        }}
        >

            <ShoppingBag size={22} strokeWidth={1.5}/>
            { count > 0 && (
                <span className="absolute top-2 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    { count}
                </span>
            )}
        </a>

    );
}

function CartToggle({cart}: Pick<HeaderProps, 'cart'>) {
  return (
    <Suspense fallback={<CartBadge count={0} />}>
      <Await resolve={cart}>
        <CartBanner />
      </Await>
    </Suspense>
  );
}

function CartBanner() {
  const originalCart = useAsyncValue() as CartApiQueryFragment | null;
  const cart = useOptimisticCart(originalCart);
  return <CartBadge count={cart?.totalQuantity ?? 0} />;
}