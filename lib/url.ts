import queryString from "query-string";

interface UrlQueryParams {
  params: string;
  key: string;
  value: string;
}

interface removeUrlQueryParams {
  params: string;
  keysToRemove: string[];
}

export const formUrlQuery = ({ params, key, value }: UrlQueryParams) => {
  const newQueryString = queryString.parse(params);

  newQueryString[key] = value;

  return queryString.stringifyUrl({
    url: window.location.pathname,
    query: newQueryString,
  });
};

export const removeKeysFromQuery = ({
  params,
  keysToRemove,
}: removeUrlQueryParams) => {
  const newQueryString = queryString.parse(params);

  keysToRemove.forEach((key) => {
    delete newQueryString[key];
  });

  return queryString.stringifyUrl(
    {
      url: window.location.pathname,
      query: newQueryString,
    },
    { skipNull: true }
  );
};
