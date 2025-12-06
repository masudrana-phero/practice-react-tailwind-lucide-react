import React from "react";

const links = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blogs",
    path: "/blogs",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
  {
    id: 5,
    name: "Employe Contact",
    path: "/contact",
  },
];

const NavBar = () => {
  return (
    <nav>
      {
        <ul className='flex'>
          {links.map((link) => (
            <li key={link.id} className="mr-10">
              <a href={link.path}>{link.name}</a>
            </li>
          ))}
        </ul>
      }
      {/* <ul className='flex'>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blog">Blogs</a></li>
                <li className='mr-10'><a href="/contact">Contact</a></li>
            </ul> */}
    </nav>
  );
};

export default NavBar;
