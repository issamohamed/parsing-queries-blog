// Every .js file in ./articles is an essay (see the README in that folder).
const files = require.context('./articles', false, /^\.\/(?!_).*\.js$/);

const WORDS_PER_MINUTE = 230;

const essays = files
  .keys()
  .map((key) => ({ slug: key.slice(2, -3), ...files(key).default }))
  .filter((essay) => {
    const complete = essay.title && !Number.isNaN(Date.parse(essay.date)) && essay.paragraphs?.length > 0;
    if (!complete) console.warn(`Left off the site: ${essay.slug} needs a title, a date and paragraphs.`);
    return complete;
  })
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || b.slug.localeCompare(a.slug));

export default essays.map((essay, index) => {
  const cut = essay.title.indexOf(': ');
  return {
    ...essay,
    heading: cut > 0 ? essay.title.slice(0, cut) : essay.title,
    subtitle: cut > 0 ? essay.title.slice(cut + 2) : '',
    number: essays.length - index,
    year: new Date(essay.date).getFullYear(),
    minutes: Math.ceil(essay.paragraphs.join(' ').split(/\s+/).length / WORDS_PER_MINUTE),
  };
});
