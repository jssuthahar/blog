import { h as createVNode, F as Fragment, _ as __astro_tag_component__ } from './astro/server_DTQ5GPql.mjs';
import { $ as $$ResponsiveImage } from './_astro_assets_C4oENF_r.mjs';
import { $ as $$Callout } from './Callout_D0ZeHEcW.mjs';
import 'clsx';

const __0___images_secure_login_journey_beginner_png__ = new Proxy({"src":"/_astro/secure-login-journey-beginner.DngBawT5.png","width":1246,"height":1606,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/secure-login-journey/images/secure-login-journey-beginner.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/secure-login-journey/images/secure-login-journey-beginner.png");
							return target[name];
						}
					});

const frontmatter = {
  "title": "The Secure Login Journey: What Happens When You Tap Sign In",
  "seoTitle": "How Secure Mobile Sign-In Really Works",
  "description": "A secure app never touches your password. It hands you to Microsoft Entra ID, gets back a signed token, and that token is all your API ever sees.",
  "highlight": "Your password goes to exactly one place: Microsoft Entra ID. Your app, your API and your database only ever see a short-lived signed token. If your login screen has a password field you built yourself, that is the thing to replace — with MSAL and the system browser.",
  "publishedAt": "2026-10-12T00:00:00.000Z",
  "category": "azure",
  "categories": ["mobile"],
  "tags": ["Azure", "Microsoft Entra ID", "OAuth", "JWT", "Authentication", "MFA", "MSAL"],
  "series": "azure-mobile-security",
  "seriesOrder": 10,
  "cover": "./images/secure-login-journey-cover.png",
  "coverAlt": "Article banner. On the left, the eyebrow \"Azure, Securing a Mobile App\" above the title \"Tap Sign in. No password.\" and the line \"Your API never sees it. Here is where the token goes.\", with the MSDEVBUILD wordmark and the author name below. On the right, three stacked boxes joined by arrows: a grey box reading \"The app hands off to Microsoft's sign-in page\", an arrow labelled \"the password\" to an amber box reading \"Password stops at Entra ID, a signed token comes back\", and an arrow labelled \"the token\" to a green box reading \"Verified locally, managed identity, no password past step 2\".",
  "draft": false,
  "faq": [{
    "q": "Does a mobile app's API ever see the user's password?",
    "a": "Not in a secure design. The app opens the system browser on Microsoft's own sign-in page, so the password goes to Microsoft Entra ID and stops there. Your API only ever receives a signed, short-lived token that proves who the user is."
  }, {
    "q": "Why does a secure mobile app open a system browser instead of its own login form?",
    "a": "Because if the app renders the password field, the app has the password, and every promise about security after that point rests on trust alone. Handing off to the system browser means the password travels to Microsoft Entra ID directly and is never visible to the app's own code."
  }, {
    "q": "How does an API verify a JWT without calling Microsoft Entra ID on every request?",
    "a": "It downloads Microsoft's public signing keys once from the OpenID configuration endpoint and caches them, then checks the signature, issuer, audience and expiry entirely offline. That costs microseconds rather than a network round trip. All four checks matter: a valid token issued for another application is still valid."
  }, {
    "q": "Where should a mobile app store the access token?",
    "a": "In the platform's secure store: the iOS Keychain or the Android Keystore (SecureStorage in .NET MAUI). Never in UserDefaults or SharedPreferences, which are plain files readable on a rooted or jailbroken device and from device backups."
  }, {
    "q": "Does a database need to store user passwords in a Microsoft Entra ID login flow?",
    "a": "No. The password stops at Entra ID and never reaches the application's own API or database. The API connects to Azure SQL with a managed identity, so there is no password anywhere in the chain after sign-in — nothing to leak if the database is ever compromised."
  }],
  "quiz": [{
    "q": "In a secure mobile sign-in, where does the user's password go?",
    "options": ["To your API, which forwards it to Entra ID", "Only to Microsoft Entra ID, through the system browser", "To your database, hashed", "To the app, which stores it in the Keychain"],
    "answer": "B",
    "explain": "The app opens the system browser on Microsoft's sign-in page, so the password goes to Entra ID and stops there. If your app draws the password field, your app has the password. Your API and database only ever see a signed token.",
    "exam": "SC-900",
    "skill": "Describe the capabilities of Microsoft Entra"
  }, {
    "q": "How does the API verify a JWT without calling Entra ID on every request?",
    "options": ["It sends each token to the token introspection endpoint", "It trusts any token with a valid expiry", "It downloads Microsoft's public signing keys once, caches them, and checks tokens locally", "It looks up the token in Azure SQL"],
    "answer": "C",
    "explain": "Keys come from the OpenID configuration endpoint and are cached. Signature, issuer, audience and expiry are then checked offline in microseconds, with no network round trip.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "Which token check do teams most often forget, letting a valid token for another application work on their API?",
    "options": ["Signature", "Audience (aud)", "Expiry (exp)", "Issuer (iss)"],
    "answer": "B",
    "explain": "A valid signature only proves Microsoft issued the token. The audience check proves it was issued for this API. Without it, a perfectly valid token for some other application gets in.",
    "exam": "SC-500",
    "skill": "Manage identity, access, and governance"
  }, {
    "q": "How does the API reach Azure SQL in this design, so no password exists past sign-in?",
    "options": ["A SQL login stored in Key Vault", "The user's access token passed through to SQL", "A shared connection string in appsettings.json", "A managed identity, with Authentication=Active Directory Default in the connection string"],
    "answer": "D",
    "explain": "The API connects with its managed identity, so the connection string carries no password. Nothing to leak and nothing to rotate. If the database leaks, there are no user passwords in it either.",
    "exam": "SC-500",
    "skill": "Secure storage, databases, and networking"
  }, {
    "q": "Why doesn't a well-built app sign the user out when the access token expires after about an hour?",
    "options": ["A refresh token gets a new access token in the background", "The token never really expires", "MFA extends the token", "The API ignores expiry for mobile clients"],
    "answer": "A",
    "explain": "The access token expires on its own after 60 to 90 minutes, and a refresh token quietly gets a new one. That is also why a stolen access token is a much smaller problem than a stolen password: it stops working by itself, soon.",
    "exam": "SC-900",
    "skill": "Describe the capabilities of Microsoft Entra"
  }]
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-happens-when-you-tap-sign-in-on-a-secure-app",
    "text": "What happens when you tap “Sign in” on a secure app?"
  }, {
    "depth": 2,
    "slug": "step-by-step-where-the-password-goes",
    "text": "Step by step: where the password goes"
  }, {
    "depth": 2,
    "slug": "what-does-the-api-check-on-every-token",
    "text": "What does the API check on every token?"
  }, {
    "depth": 2,
    "slug": "the-part-that-surprises-people",
    "text": "The part that surprises people"
  }, {
    "depth": 2,
    "slug": "what-happens-after-the-token-expires",
    "text": "What happens after the token expires"
  }, {
    "depth": 2,
    "slug": "how-to-check-your-own-app",
    "text": "How to check your own app"
  }, {
    "depth": 2,
    "slug": "key-takeaways",
    "text": "Key takeaways"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    "astro-image": "astro-image",
    code: "code",
    em: "em",
    h2: "h2",
    li: "li",
    p: "p",
    pre: "pre",
    span: "span",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ul: "ul",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: ["Priya opens a food delivery app at 7pm, hungry, and taps ", createVNode(_components.strong, {
        children: "Sign in"
      }), ". About a second and a half later she’s looking at her past orders."]
    }), "\n", createVNode(_components.p, {
      children: "In that second and a half, her password went to exactly one place. It wasn’t the app. It wasn’t your API. It definitely wasn’t your database. This post follows that one tap all the way down, because once you’ve seen the journey, it’s very hard to go back to building your own login form."
    }), "\n", createVNode(_components.h2, {
      id: "what-happens-when-you-tap-sign-in-on-a-secure-app",
      children: "What happens when you tap “Sign in” on a secure app?"
    }), "\n", createVNode(_components.p, {
      children: "A secure app never handles your password. It hands you to Microsoft Entra ID, Entra ID checks who you are, and the app gets back a signed token: that token, not the password, is what every system after that point sees."
    }), "\n", createVNode("figure", {
      children: [createVNode(_components.p, {
        children: createVNode(_component0, {
          alt: "Six steps drawn top to bottom, each with an icon. 1, a phone: Priya taps Sign in and the app opens Microsoft's sign-in page instead of its own password box. 2, a globe: she types her password on Microsoft's page, and only Microsoft sees it. A red dashed line below this step reads \"her password never goes below this line\". 3, a bell: she approves on her phone (MFA), so a stolen password alone is useless. 4, a shield with a tick: Microsoft hands back a signed pass, the token, which says who she is and expires in about an hour. 5, the App Service icon: your API checks the pass by itself, without calling Microsoft. 6, the Azure SQL icon: the API opens the database with its own managed identity, so no password exists in code, config or the database. A green box at the end reads \"Her password went to exactly one place: Microsoft.\"",
          src: __0___images_secure_login_journey_beginner_png__
        })
      }), createVNode("figcaption", {
        children: "Figure 1 — one sign-in, in plain English. The password exists only above the red line."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "step-by-step-where-the-password-goes",
      children: "Step by step: where the password goes"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "1. The app hands off (about 20ms)."
      }), " It opens the system browser, or a secure web view, on the Microsoft sign-in page. Not a text field the app drew itself. This sounds like a detail. It’s the whole thing: if your app renders the password field, your app has the password, and every promise you make after that is on trust."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "2. The password stops at Entra ID."
      }), " It travels to Microsoft and nowhere else. Your API isn’t in this step and never will be. If your database leaks tomorrow, there are no passwords in it. You never had any."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "3. MFA: the slow bit, and it’s her, not the system."
      }), " Priya approves the prompt on her phone. That’s what makes a stolen password worthless. It matters a lot, because password reuse is exactly what credential-stuffing bots run on (more on those in ", createVNode(_components.a, {
        href: "../ai-bot-attacks-mobile-app",
        children: "the post on automated login attacks"
      }), ")."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "4. A signed token comes back (about 1.4 seconds in)."
      }), " A JWT: who she is, what she’s allowed to do, when it expires, and Microsoft’s signature over all of it. Usually valid for 60–90 minutes. The app stores it in the iOS Keychain or Android Keystore, never in ", createVNode(_components.code, {
        children: "UserDefaults"
      }), " or ", createVNode(_components.code, {
        children: "SharedPreferences"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "5. Your API verifies it locally (microseconds)."
      }), " This is the step people assume is a network call. It isn’t. Your API downloaded Microsoft’s public signing keys once, cached them, and now checks every token on its own."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "6. No password below the API either."
      }), " Your API reaches Azure SQL with a managed identity:"]
    }), "\n", createVNode(_components.pre, {
      class: "astro-code astro-code-themes github-light github-dark-dimmed",
      style: {
        backgroundColor: "#fff",
        "--shiki-dark-bg": "#22272e",
        color: "#24292e",
        "--shiki-dark": "#adbac7",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "text",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Server=msdev.database.windows.net;"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Authentication=Active Directory Default;"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "No password in the connection string. Nothing to leak, nothing to rotate."
    }), "\n", createVNode(_components.h2, {
      id: "what-does-the-api-check-on-every-token",
      children: "What does the API check on every token?"
    }), "\n", createVNode(_components.p, {
      children: "Four things, and all four matter:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Check"
          }), createVNode(_components.th, {
            children: "What it proves"
          }), createVNode(_components.th, {
            children: "What goes wrong if you skip it"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Signature"
          }), createVNode(_components.td, {
            children: "Microsoft issued it and nobody edited it"
          }), createVNode(_components.td, {
            children: "Anyone can forge a token"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Issuer (", createVNode(_components.code, {
              children: "iss"
            }), ")"]
          }), createVNode(_components.td, {
            children: ["It came from ", createVNode(_components.em, {
              children: "your"
            }), " tenant"]
          }), createVNode(_components.td, {
            children: "A token from another tenant gets in"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Audience (", createVNode(_components.code, {
              children: "aud"
            }), ")"]
          }), createVNode(_components.td, {
            children: ["It was issued for ", createVNode(_components.em, {
              children: "this"
            }), " API"]
          }), createVNode(_components.td, {
            children: "A valid token for a different app works on yours"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: ["Expiry (", createVNode(_components.code, {
              children: "exp"
            }), ")"]
          }), createVNode(_components.td, {
            children: "It’s still in date"
          }), createVNode(_components.td, {
            children: "A token stolen last week still works"
          })]
        })]
      })]
    }), "\n", createVNode($$Callout, {
      type: "warning",
      children: createVNode(_components.p, {
        children: "Signature alone isn’t enough. The audience check is the one teams forget. A perfectly valid token issued for some other application is still perfectly valid. Just not for you."
      })
    }), "\n", createVNode(_components.h2, {
      id: "the-part-that-surprises-people",
      children: "The part that surprises people"
    }), "\n", createVNode(_components.p, {
      children: "After step 2, there’s no password anywhere. Not in the app. Not in your config, the connection string or the database. The only thing moving through the system is a short-lived signed token. It expires on its own."
    }), "\n", createVNode(_components.h2, {
      id: "what-happens-after-the-token-expires",
      children: "What happens after the token expires"
    }), "\n", createVNode(_components.p, {
      children: "The access token expires after about an hour. A refresh token quietly gets a new one in the background, which is why a well-built app doesn’t sign you out every 60 minutes, and it’s also why a stolen access token is a much smaller problem than a stolen password. It stops working by itself, soon."
    }), "\n", createVNode(_components.h2, {
      id: "how-to-check-your-own-app",
      children: "How to check your own app"
    }), "\n", createVNode(_components.p, {
      children: ["Open your login screen and look for a password field you built, because if it’s there, your app is handling passwords. Nothing above applies to you yet. Moving to ", createVNode(_components.a, {
        href: "https://learn.microsoft.com/entra/identity-platform/msal-overview",
        children: "MSAL"
      }), " and the system browser is the change that makes it apply. It’s usually less work than the login form you’d be deleting."]
    }), "\n", createVNode(_components.h2, {
      id: "key-takeaways",
      children: "Key takeaways"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "A secure app never renders its own password field — it hands the user to Microsoft’s sign-in page via the system browser."
      }), "\n", createVNode(_components.li, {
        children: "The password reaches Microsoft Entra ID and stops there; your API and database never see it."
      }), "\n", createVNode(_components.li, {
        children: "Token verification is a local check against cached signing keys, not a network call per request."
      }), "\n", createVNode(_components.li, {
        children: ["Check signature, issuer, audience ", createVNode(_components.strong, {
          children: "and"
        }), " expiry — a valid signature doesn’t mean the token was meant for your API."]
      }), "\n", createVNode(_components.li, {
        children: "Reach Azure SQL with a managed identity, so no password exists anywhere past sign-in."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Earlier in this series: ", createVNode(_components.a, {
        href: "/blog/insecure-vs-secure-architecture/",
        children: "Insecure vs Secure: The Same Mobile App, Two Azure Architectures"
      }), " and ", createVNode(_components.a, {
        href: "/blog/azure-key-vault-explained/",
        children: "Azure Key Vault Explained: The One Secret Tutorials Never Remove"
      }), "."]
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}

const url = "src/content/blog/azure-mobile-security/secure-login-journey/secure-login-journey.mdx";
const file = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/secure-login-journey/secure-login-journey.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$ResponsiveImage },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/Users/suthahar/Documents/GitHub/blog/src/content/blog/azure-mobile-security/secure-login-journey/secure-login-journey.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
