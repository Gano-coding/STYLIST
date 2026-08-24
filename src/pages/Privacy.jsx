import { useApp } from "../context/AppContext";

const content = {
  zh: {
    sections: [
      {
        title: "本地数据存储",
        body: "Stylist 是一个纯前端应用。你的测试答案、上传的穿搭图片和标签等数据仅存储在你当前使用设备的浏览器 IndexedDB / localStorage 中，不会上传至任何服务器。"
      },
      {
        title: "第三方图片",
        body: "应用中使用的部分示例图片来自 Unsplash，版权归原作者所有，仅用于产品展示目的。"
      },
      {
        title: "联盟链接",
        body: "商城页面中的部分商品购买链接为联盟链接，通过该链接完成购买可能会为我们产生一定佣金，不会增加你的购买成本。"
      },
      {
        title: "清除数据",
        body: "你可以随时通过清除浏览器缓存或站点数据的方式，删除所有保存在本设备上的信息，包括测试记录和穿搭库内容。"
      }
    ]
  },
  en: {
    sections: [
      {
        title: "Local Data Storage",
        body: "Stylist is a fully front-end application. Your quiz answers, uploaded outfit images, and tags are stored only in your browser's IndexedDB / localStorage on this device, and are never uploaded to any server."
      },
      {
        title: "Third-Party Images",
        body: "Some sample images used in this app are sourced from Unsplash and remain the property of their original authors. They are used for product demonstration purposes only."
      },
      {
        title: "Affiliate Links",
        body: "Some product links in the shop page are affiliate links. Purchases made through these links may earn us a small commission at no extra cost to you."
      },
      {
        title: "Clearing Your Data",
        body: "You can delete all information stored on this device, including quiz history and lookbook content, at any time by clearing your browser cache or site data."
      }
    ]
  }
};

export default function Privacy() {
  const { t, lang } = useApp();
  const { sections } = content[lang] || content.en;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="font-display text-2xl font-bold text-text-primary mb-6">{t("privacy_policy")}</h1>
      <div className="flex flex-col gap-6">
        {sections.map((section) => (
          <div key={section.title}>
            <h2 className="font-display text-base font-semibold text-text-primary mb-2">{section.title}</h2>
            <p className="text-text-secondary leading-relaxed text-sm">{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
