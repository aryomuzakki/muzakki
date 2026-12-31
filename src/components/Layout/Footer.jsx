const Footer = () => {
  return (
    <section className="tw-flex tw-justify-center tw-border-t tw-border-primary-800 tw-bg-gradient-primary-2 tw-p-6 tw-text-primary-200 sm:tw-px-12 lg:tw-px-24">
      <p className="tw-text-sm tw-font-extralight">
        Copyright &copy; {new Date().getFullYear()} Muhammad Aryo Muzakki
      </p>
    </section>
  );
};

export default Footer;
