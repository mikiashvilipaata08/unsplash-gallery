import axios from 'axios';


const api = axios.create({
  baseURL: 'https://api.unsplash.com',
});


export const fetchPhotos = async (page: number, query: string = '') => {
  const endpoint = query ? '/search/photos' : '/photos';
  const response = await api.get(endpoint, {
    params: {
      page,
      per_page: 20,
      query,
      client_id: 'qpqN3LtS1hXPmKiajVkw9HhqxJu922p0iVW_TP7SdZU'
    },
  });
  return query ? response.data.results : response.data;
};