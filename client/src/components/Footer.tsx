const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container max-w-4xl mx-auto text-center">
        <p className="text-foreground/60 text-sm">
          © {currentYear}. Made with passion by Chaitanya Tanneeru.<br />
          All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
