import axios from 'axios';

export const fetchMockApplications = async () => {
  try {
    const response = await axios.get('https://dummyjson.com/products?limit=12');
    const products = response.data.products;

    const statuses = ['Applied', 'Interviewing', 'Offer', 'Rejected'];
    const platforms = ['LinkedIn', 'Indeed', 'Company Website', 'Referral'];
    const locations = ['Remote', 'On-site', 'Hybrid'];

    return products.map((product, index) => ({
      id: `DJ-${product.id}`,
      company: product.brand || 'TechCorp',
      role: product.title,
      location: locations[index % locations.length],
      salary: product.price * 1000,
      currency: "USD",
      platform: platforms[index % platforms.length],
      status: statuses[index % statuses.length],
      appliedDate: new Date(Date.now() - index * 86400000).toISOString().split('T')[0],
      interviewDate: statuses[index % statuses.length] === 'Interviewing' 
        ? new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0] 
        : "",
      notes: product.description,
      bookmarked: index % 3 === 0,
    }));
  } catch (error) {
    console.error('Error fetching mock applications:', error);
    return []; // Return empty if API fails
  }
};

export const getCompanyLogo = (companyName) => {
  if (!companyName) return '';
  const domain = companyName.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
  return `https://logo.clearbit.com/${domain}`;
};
