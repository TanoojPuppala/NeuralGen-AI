
export const CTAButton = () => {
    return (
      <Button 
        size="lg" 
        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
      >
        Get Free Consultation
        <FiArrowRightCircle className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
      </Button>
    );
  };
  