// Exact aliases are intentional: don't rewrite brand names such as The Cake Shop Delhi.
const normalize = value => String(value || '').normalize('NFKD').replace(/\p{M}/gu,'')
  .toLowerCase().replace(/[–—-]/g,' ').replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'');
const rules = [
  ['bakeries','cake shops and bakeries selling cakes',['cake_shop','bakery'], 'commercial.food_and_drink.bakery,commercial.food_and_drink.confectionery', /^(?:cakes?|cake (?:shops?|stores?|bakeries|bakery|retailers?)|bakeries|bakery|bakeries (?:&|and) cake shops|patisseries?|pastry shops?)$/],
  ['fuel','petrol pumps and fuel stations',['gas_station'],'service.vehicle.fuel',/^(?:petrol pumps?|petrol stations?|fuel stations?|gas stations?)$/],
  ['pharmacy','pharmacies and medical stores',['pharmacy','drugstore'],'healthcare.pharmacy',/^(?:pharmac(?:y|ies)|chemists?|medical stores?|medicine shops?|medicine stores?|drugstores?|medical shops?)$/],
  ['cafes','cafes and coffee shops',['cafe','coffee_shop'],'catering.cafe',/^(?:cafes?|coffee shops?|coffee)$/],
  ['restaurants','restaurants',['restaurant'],'catering.restaurant,catering.fast_food',/^(?:restaurants?|food|places to eat)$/],
  ['desserts','dessert shops',['dessert_shop','ice_cream_shop'],'catering.ice_cream,commercial.food_and_drink.confectionery',/^(?:desserts?|dessert shops?|ice cream|ice cream shops?)$/],
  ['bowling','bowling alleys',['bowling_alley'],'sport,entertainment',/^(?:bowling|bowling alleys|bowling alley)$/],
  ['tyres','tyre shops and puncture repair services',['car_repair','tire_shop'],'service.vehicle.repair',/^(?:(?:tyre|tire) (?:shops?|repairs?|puncture repair)|puncture repair(?: shops?)?)$/],
  ['sweets','Indian sweet shops and mithai stores',['candy_store','confectionery'],'commercial.food_and_drink.confectionery',/^(?:mithai(?: shops?)?|sweet shops?|sweets|indian sweet shops?)$/],
  ['shopping','shopping malls',['shopping_mall'],'commercial.shopping_mall,commercial.marketplace',/^(?:shopping|shopping malls?|malls?)$/],
  ['parks','parks',['park'],'leisure.park',/^(?:parks?)$/],
  ['sights','tourist attractions and places to visit',['tourist_attraction'],'tourism,heritage',/^(?:sights|sightseeing|places to visit|tourist attractions?)$/],
  ['coworking','coworking spaces',[],'office.coworking',/^(?:co ?working(?: spaces?)?)$/],
  ['activity','things to do',[],'activity,entertainment,sport',/^(?:activities|things to do)$/]
];
// Only recognize explicit generic product requests. Keep the item in the query.
const products = [
  [/^(?:(?:custom(?:ised|ized)?|birthday|wedding|anniversary|eggless|chocolate|vanilla|red velvet|bento|photo|designer|vegan|gluten free) cakes?|cakes? (?:for (?:a )?(?:birthday|wedding|anniversary)|delivery)|cupcakes?|brownies|pastries)$/,'bakeries'],
  [/^(?:momos?|dumplings?|golgapp[ae]|pani puri|puchka|chole bhature|pizza|burgers?|biryani|dosa|idli|samosas?|hot ?pot|noodles)$/,'restaurants'],
  [/^(?:medicine|medicines|medication|medicines? at night)$/,'pharmacy']
];
const unwrap = value => normalize(value).replace(/^(?:where (?:can|could) i (?:buy|get|find|eat)|places (?:to|that) (?:buy|sell|get|eat)|shops (?:selling|that sell)|looking for|find me|find|buy|get)\s+/,'').replace(/\s+(?:near me|nearby)$/,'');
export function resolvePlaceIntent(keyword,category) {
  const original = String(keyword || '').trim();
  const query = unwrap(original);
  const direct = rules.find(rule=>rule[4].test(query));
  const product = products.find(([pattern])=>pattern.test(query));
  const rule = direct || (product && rules.find(rule=>rule[0]===product[1])) || (!original && rules.find(rule=>rule[0]===category));
  if (!rule) return {kind:original?'text':'browse',term:original || 'things to do',types:[],geoCategories:'',label:''};
  const [id,term,types,geoCategories] = rule;
  const isProduct = Boolean(product&&!direct);
  const productTerm = id==='bakeries' ? `cake shops and bakeries selling ${query}` : id==='restaurants' ? `restaurants and food stalls serving ${query}` : 'pharmacies and medical stores';
  return {kind:isProduct?'product':'category',id,term:isProduct?productTerm:term,types,geoCategories,label:isProduct?productTerm:term};
}
