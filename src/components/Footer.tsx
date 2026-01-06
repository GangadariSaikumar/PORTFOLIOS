const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t">
      <div className="container mx-auto text-center">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} Portfolio. Built with passion and creativity.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
